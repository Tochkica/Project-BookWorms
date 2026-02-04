from django.db import models
from django.contrib.auth.models import User

class Author(models.Model):
    firstname = models.CharField(max_length=100)
    lastname = models.CharField(max_length=100)
    user = models.ForeignKey(User, on_delete=models.SET_NULL, related_name='authors', null=True, blank=True)
    bio = models.TextField()
    birth_date = models.DateField(null=True, blank=True)

    def __str__(self):
        return f"{self.firstname} {self.lastname}"

class Book (models.Model):
    title = models.CharField(max_length=200)
    author = models.ManyToManyField(Author, related_name='books')
    published_date = models.DateField()
    isbn13 = models.IntegerField(max_length=13) 


class Review(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    rating = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')
    book = models.ForeignKey(Book, on_delete=models.CASCADE, related_name='reviews')
    
    def __str__(self):
        return self.title
    
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['author', 'book'], name='unique_comment_author_book')
        ]


class UserBook(models.Model):
    class Status(models.TextChoices):
        WANT = "WANT", "Reading list"
        CURRENT = "CURRENT", "Currently reading"
        READ = "READ", "Read"

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    book = models.ForeignKey(Book, on_delete=models.CASCADE)
    status = models.CharField(max_length=10, choices=Status.choices)

    class Meta:
        # A user can have a book only once, therefore only one status.
        constraints = [
            models.UniqueConstraint(fields=["user", "book"], name="uniq_user_book")
        ]