import React from 'react';
import UserInfoCard from '../../../components/UserProfile/UserInfoCard';
import UserMetaCard from '../../../components/UserProfile/UserMetaCard';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import PageMeta from '../../../components/common/PageMeta';
import UserAddressCard from '../../../components/UserProfile/UserAddressCard';
import StudentCourseCard from '../../../components/students/StudentCourseCard';

const StudenProfile = () => {
  const userProfileData = {
    firstName: "Vyshnav",
    lastName: "G R",
    email: "randomuser@pimjo.com",
    phone: "+09 363 398 46",
    bio: "Team Manager",
    role: "Team Manager",
    location: "Arizona, United States",
    image: "/images/user/owner.jpg",
    socialLinks: {
      facebook: "https://www.facebook.com/PimjoHQ",
      twitter: "https://x.com/PimjoHQ",
      linkedin: "https://www.linkedin.com/company/pimjo",
      instagram: "https://instagram.com/PimjoHQ",
    },
    address: {
      country: "United States",
      cityState: "Phoenix, Arizona, United States",
      postalCode: "ERT 2489",
      taxId: "AS4568384",
    },
  };
  const studentCourses = [
    {
      id: "course1",
      title: "React Basics",
      instructor: "John Doe",
      status: "Active",
    },
    {
      id: "course2",
      title: "Node.js Essentials",
      instructor: "Jane Smith",
      status: "Completed",
    },
  ];
  return (
    <>
      <PageMeta
        title="React.js Profile Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Profile Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Profile" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Profile
        </h3>

        <div className="space-y-6">
          <UserMetaCard
            firstName={userProfileData.firstName}
            lastName={userProfileData.lastName}
            email={userProfileData.email}
            phone={userProfileData.phone}
            bio={userProfileData.bio}
            role={userProfileData.role}
            location={userProfileData.location}
            image={userProfileData.image}
            socialLinks={userProfileData.socialLinks}
            onSave={(data) => console.log("Updated User Meta Data:", data)}
          />

          <UserInfoCard
            user={{
              firstName: userProfileData.firstName,
              lastName: userProfileData.lastName,
              email: userProfileData.email,
              phone: userProfileData.phone,
              bio: userProfileData.bio,
              social: {
                facebook: userProfileData.socialLinks.facebook,
                x: userProfileData.socialLinks.twitter,
                linkedin: userProfileData.socialLinks.linkedin,
                instagram: userProfileData.socialLinks.instagram,
              },
            }}
            onSave={(updatedUser) => console.log("Updated User Info:", updatedUser)}
          />

          <UserAddressCard
            address={userProfileData.address}
            onSave={(updatedAddress) => console.log("Updated Address:", updatedAddress)}
          />

<StudentCourseCard
  courses={studentCourses}
  onUpdate={(updated) => console.log("Updated Courses:", updated)}
/>
        </div>
      </div>
    </>
  );
};

export default StudenProfile;
