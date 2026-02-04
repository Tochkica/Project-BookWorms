from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register("books", BookViewSet, basename="books")
router.register("users", UserViewSet, basename="users")
router.register("authors", AuthorViewSet, basename="authors")
router.register("review", ReviewViewSet, basename="reviews")
router.register("userbook", UserBookViewSet, basename="userbooks")

urlpatterns = router.urls