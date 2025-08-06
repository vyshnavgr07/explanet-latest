import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import MainLayout from "./layout/MainLayout";
import ScrollToTop from "./components/common/ScrollToTop";
import Home from "./pages/Dashboard/Home";
import Landing from "./components/landing";
import CourseLayout from "./layout/CourseLayout";
import Courses from "./pages/Courses";
import CourseList from "./pages/courses/Courses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Category from "./pages/courses/CategoryList";
import AddCourses from "./pages/courses/AddCourses";
import AddCategory from "./pages/courses/AddCategory";
import Students from "./pages/students/Students";
import LabsList from "./pages/labs/LabsList";
import AddLabs from './pages/labs/AddLabs'
import AddLab from "./pages/labs/AddLabs";
export default function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* Main Layout Routes */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />


        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing/>} />
          <Route element={<CourseLayout />}>
            <Route path="/courses" element={<Courses />} />
          </Route>
        </Route>

        {/* Dashboard Layout Routes */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/profile" element={<UserProfiles />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/blank" element={<Blank />} />
          <Route path="/category">
          <Route path="list" element={<Category/>} />
          <Route path="add" element={<AddCategory/>} />
          </Route>
          <Route path="/student" element={<Students/>} />
          <Route path="/course">
          <Route path="list" element={<CourseList />} />
          <Route path="add" element={<AddCourses/>} />
          </Route>
          
          <Route path="/lab">
          <Route path="list" element={<LabsList/>} />
          <Route path="add" element={<AddLab/>} />
          </Route>
          
          {/* Forms */}
          <Route path="/form-elements" element={<FormElements />} />

          {/* Tables */}
          <Route path="/basic-tables" element={<BasicTables />} />

          {/* UI Elements */}
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/avatars" element={<Avatars />} />
          <Route path="/badge" element={<Badges />} />
          <Route path="/buttons" element={<Buttons />} />
          <Route path="/images" element={<Images />} />
          <Route path="/videos" element={<Videos />} />

          {/* Charts */}
          <Route path="/line-chart" element={<LineChart />} />
          <Route path="/bar-chart" element={<BarChart />} />
        </Route>

        {/* Auth Pages */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
