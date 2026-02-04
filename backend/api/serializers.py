from django.contrib.auth.models import User
from rest_framework import serializers
from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

class ReviewSerializer(serializers.ModelSerializer):
    author = serializers.ReadOnlyField(source='author.username')

    class Meta:
        model = Review
        fields = ['id', 'title', 'content', 'rating', 'created_at', 'author', 'book']
        extra_kwargs = {'author': {'read_only': True}}

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = '__all__'

class BookSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(many=True, read_only=True)
    author_ids = serializers.PrimaryKeyRelatedField(
        queryset=Author.objects.all(), many=True, write_only=True, source='author'
    )

    class Meta:
        model = Book
        fields = '__all__'

    def create(self, validated_data):
        authors = validated_data.pop('author')
        book = Book.objects.create(**validated_data)
        book.author.set(authors)
        return book

class AuthorDetailSerializer(serializers.ModelSerializer):
    books = serializers.SerializerMethodField()

    class Meta:
        model = Author
        fields = ['id', 'firstname', 'lastname', 'user', 'bio', 'birth_date', 'books']

    def get_books(self, obj):
        return [
            {"id": book.id, "title": book.title, "published_date": str(book.published_date), "isbn13": book.isbn13}
            for book in obj.books.all()
        ]

class BookDetailSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(many=True, read_only=True)
    reviews = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = ['id', 'title', 'author', 'published_date', 'isbn13', 'reviews']

    def get_reviews(self, obj):
        return [
            {
                "id": review.id,
                "title": review.title,
                "content": review.content,
                "rating": review.rating,
                "author": review.author.username,
                "created_at": review.created_at.isoformat(),
            }
            for review in obj.reviews.all().order_by('-created_at')
        ]

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ("id", "username", "email", "first_name", "last_name", "is_staff", "is_superuser")
        read_only_fields = ("id", "username", "is_staff", "is_superuser")


class SimpleBookSerializer(serializers.ModelSerializer):
    class Meta:
        model = Book
        fields = ["id", "title", "published_date", "isbn13"]

class UserBookSerializer(serializers.ModelSerializer):
    book = SimpleBookSerializer(read_only=True)

    class Meta:
        model = UserBook
        fields = ["id", "book", "status"]

class UserBookWriteSerializer(serializers.ModelSerializer):
    book_id = serializers.PrimaryKeyRelatedField(
        source="book", queryset=Book.objects.all(), write_only=True
    )

    class Meta:
        model = UserBook
        fields = ["book_id", "status"]