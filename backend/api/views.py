from django.shortcuts import render
from django.db.models import Avg
from rest_framework import status
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework import generics
from .serializers import *
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import *
from rest_framework.filters import SearchFilter
from rest_framework.response import Response
from rest_framework.views import APIView

class ReviewListCreateView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Review.objects.filter(author=self.request.user)

    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(author=self.request.user)
        else:
            print(serializer.errors)

class ReviewDeleteView(generics.DestroyAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Review.objects.filter(author=self.request.user)
    
class CreateUserView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]


class BookViewSet(generics.ListAPIView):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    permission_classes = [AllowAny]
    filter_backends = [SearchFilter]
    search_fields = ['title']

    def get_queryset(self):
        return Book.objects.annotate(
            avg_rating=Avg("reviews__rating")
        ).order_by(models.F("avg_rating").desc(nulls_last=True))
    
class BookCreateView(generics.ListCreateAPIView):
    queryset = Book.objects.all()
    serializer_class = BookSerializer
    permission_classes = [AllowAny]
    filter_backends = [SearchFilter]

class AuthorCreateView(generics.ListCreateAPIView):
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer
    permission_classes = [AllowAny]
    filter_backends = [SearchFilter]

class BookDetailView(generics.RetrieveAPIView):
    queryset = Book.objects.all()
    serializer_class = BookDetailSerializer
    permission_classes = [AllowAny]

class AuthorDetailView(generics.RetrieveAPIView):
    queryset = Author.objects.all()
    serializer_class = AuthorDetailSerializer
    permission_classes = [AllowAny]

class MeView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UserProfileSerializer

    def get(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

    def put(self, request):
        serializer = self.get_serializer(
            request.user, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request):
        request.user.delete()
        return Response(status=204)
    
class UserBookListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = UserBook.objects.filter(user=request.user).select_related("book")

        status_param = request.query_params.get("status")
        if status_param:
            qs = qs.filter(status=status_param)

        serializer = UserBookSerializer(qs, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = UserBookWriteSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        book = serializer.validated_data["book"]
        status_value = serializer.validated_data["status"]

        obj, _ = UserBook.objects.update_or_create(
            user=request.user,
            book=book,
            defaults={"status": status_value},
        )

        return Response(
            UserBookSerializer(obj).data,
            status=status.HTTP_200_OK
        )
    
class UserBookDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        UserBook.objects.filter(user=request.user, book_id=pk).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)