from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth.admin import GroupAdmin as BaseGroupAdmin
from django.contrib.auth.models import User, Group
from unfold.admin import ModelAdmin
from .models import Author, Book, Review, UserBook


@admin.register(Author)
class AuthorAdmin(ModelAdmin):
    list_display = ("id", "firstname", "lastname", "user", "birth_date")
    search_fields = ("firstname", "lastname", "bio", "user__username", "user__email")
    list_filter = ("birth_date",)
    ordering = ("lastname", "firstname")
    autocomplete_fields = ("user",)


@admin.register(Book)
class BookAdmin(ModelAdmin):
    list_display = ("id", "title", "published_date", "isbn13")
    search_fields = ("title", "author__firstname", "author__lastname")
    list_filter = ("published_date",)
    ordering = ("title",)
    filter_horizontal = ("author",)


@admin.register(Review)
class ReviewAdmin(ModelAdmin):
    list_display = ("id", "title", "rating", "author", "book", "created_at")
    search_fields = ("title", "content", "author__username", "author__email", "book__title")
    list_filter = ("rating", "created_at")
    ordering = ("-created_at",)
    autocomplete_fields = ("author", "book")
    readonly_fields = ("created_at",)


@admin.register(UserBook)
class UserBookAdmin(ModelAdmin):
    list_display = ("id", "user", "book__title", "status")
    search_fields = ("user__username", "user__email", "book__title")
    list_filter = ("status",)
    autocomplete_fields = ("user", "book")


admin.site.unregister(User)
admin.site.unregister(Group)


@admin.register(User)
class UserAdmin(BaseUserAdmin, ModelAdmin):
    pass


@admin.register(Group)
class GroupAdmin(BaseGroupAdmin, ModelAdmin):
    pass
