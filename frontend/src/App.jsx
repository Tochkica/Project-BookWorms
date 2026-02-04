import react from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MyComments from "./pages/MyComments"
import NotFound from "./pages/NotFound"
import LandingPage from "./pages/LandingPage"
import AuthLandingPage from "./pages/AuthLandingPage"
import Profile from "./pages/Profile"
import AuthorDetail from "./pages/AuthorDetail"
import BookDetail from "./pages/BookDetail"
import AuthBookDetail from "./pages/AuthBookDetail"
import BookMoreInfo from "./pages/BookMoreInfo"
import UserBookList from "./pages/UserBookList"
import ProtectedRoute from "./components/ProtectedRoute"
import CmsLayout from "./pages/cms/CmsLayout"
import CmsUsers from "./pages/cms/CmsUsers"
import CmsUserForm from "./pages/cms/CmsUserForm"
import CmsBooks from "./pages/cms/CmsBooks"
import CmsBookForm from "./pages/cms/CmsBookForm"
import CmsAuthors from "./pages/cms/CmsAuthors"
import CmsAuthorForm from "./pages/cms/CmsAuthorForm"
import CmsReviews from "./pages/cms/CmsReviews"
import CmsUserBooks from "./pages/cms/CmsUserBooks"

function Logout() {
  localStorage.clear()
  return <Navigate to="/login" />
}

function RegisterAndLogout() {
  localStorage.clear()
  return <Register />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute fallback={<LandingPage />}>
              <AuthLandingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-reviews"
          element={
            <ProtectedRoute>
              <MyComments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-reading-list"
          element={
            <ProtectedRoute>
              <UserBookList status="WANT" title="My Reading List" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/currently-reading"
          element={
            <ProtectedRoute>
              <UserBookList status="CURRENT" title="Currently Reading" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/books-read"
          element={
            <ProtectedRoute>
              <UserBookList status="READ" title="Books Read" />
            </ProtectedRoute>
          }
        />
        <Route path="/authors/:id" element={<AuthorDetail />}/>
        <Route
          path="/books/:id"
          element={
            <ProtectedRoute fallback={<BookDetail />}>
              <AuthBookDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/books/:id/more-info"
          element={
            <ProtectedRoute>
              <BookMoreInfo />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />}/>
        <Route path="/logout" element={<Logout />}/>
        <Route path="/register" element={<RegisterAndLogout />}/>
        <Route
          path="/cms"
          element={
            <ProtectedRoute requireStaff>
              <CmsLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="users" />} />
          <Route path="users" element={<CmsUsers />} />
          <Route path="users/new" element={<CmsUserForm />} />
          <Route path="books" element={<CmsBooks />} />
          <Route path="books/new" element={<CmsBookForm />} />
          <Route path="authors" element={<CmsAuthors />} />
          <Route path="authors/new" element={<CmsAuthorForm />} />
          <Route path="reviews" element={<CmsReviews />} />
          <Route path="book-lists" element={<CmsUserBooks />} />
        </Route>
        <Route path="*" element={<NotFound />}/>
      </Routes>

    </BrowserRouter>
  )
}

export default App
