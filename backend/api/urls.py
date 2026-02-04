from django.contrib import admin
from . import views
from django.urls import path
from .views import *
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("reviews/", views.ReviewListCreateView.as_view(), name="review-list"),
    path("reviews/delete/<int:pk>/", views.ReviewDeleteView.as_view(), name="delete-review"),
    path('recomended-books/', BookViewSet.as_view(), name='book-list'),
    path('books/', BookCreateView.as_view(), name='book-create'),
    path('authors/', AuthorCreateView.as_view(), name='author-list-create'),
    path('authors/<int:pk>/', AuthorDetailView.as_view(), name='author-detail'),
    path('books/<int:pk>/', BookDetailView.as_view(), name='book-detail'),
    path("me/", MeView.as_view(), name="me"),
    path("user-books/", UserBookListCreateView.as_view(), name="user-book-list"),
    path("user-books/delete/<int:pk>/", UserBookDeleteView.as_view(), name="user-book-delete"),
    path("cms/", include("cms.urls")),
]