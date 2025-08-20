import React from "react";
import UserInfoCard from "../../../components/UserProfile/UserInfoCard";
import UserMetaCard from "../../../components/UserProfile/UserMetaCard";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import PageMeta from "../../../components/common/PageMeta";
import UserAddressCard from "../../../components/UserProfile/UserAddressCard";


const FacultyDetail = () => {
  const facultyProfileData = {
    firstName: "John",
    lastName: "Doe",
    email: "johndoe@university.com",
    phone: "+1 555 123 4567",
    bio: "Senior Lecturer in Computer Science with 10+ years of teaching experience.",
    role: "Professor",
    location: "California, United States",
    image: "/images/user/faculty.jpg",
    socialLinks: {
      facebook: "https://www.facebook.com/facultyjohn",
      twitter: "https://x.com/facultyjohn",
      linkedin: "https://www.linkedin.com/in/facultyjohn",
      instagram: "https://instagram.com/facultyjohn",
    },
    address: {
      country: "United States",
      cityState: "Los Angeles, California, United States",
      postalCode: "90001",
      facultyId: "FAC12345",
    },
  };

  const subjectsTaught = [
    {
      id: "subj1",
      title: "Data Structures & Algorithms",
      semester: "Semester 3",
      status: "Active",
    },
    {
      id: "subj2",
      title: "Database Management Systems",
      semester: "Semester 4",
      status: "Active",
    },
  ];

  return (
    <>
      <PageMeta
        title="Faculty Detail | Admin Dashboard"
        description="Faculty detail page for viewing and editing faculty profile and teaching subjects."
      />
      <PageBreadcrumb pageTitle="Faculty Detail" />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <h3 className="mb-5 text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-7">
          Faculty Profile
        </h3>

        <div className="space-y-6">
          <UserMetaCard
            firstName={facultyProfileData.firstName}
            lastName={facultyProfileData.lastName}
            email={facultyProfileData.email}
            phone={facultyProfileData.phone}
            bio={facultyProfileData.bio}
            role={facultyProfileData.role}
            location={facultyProfileData.location}
            image={facultyProfileData.image}
            socialLinks={facultyProfileData.socialLinks}
            onSave={(data) => console.log("Updated Faculty Meta Data:", data)}
          />

          <UserInfoCard
            user={{
              firstName: facultyProfileData.firstName,
              lastName: facultyProfileData.lastName,
              email: facultyProfileData.email,
              phone: facultyProfileData.phone,
              bio: facultyProfileData.bio,
              social: {
                facebook: facultyProfileData.socialLinks.facebook,
                x: facultyProfileData.socialLinks.twitter,
                linkedin: facultyProfileData.socialLinks.linkedin,
                instagram: facultyProfileData.socialLinks.instagram,
              },
            }}
            onSave={(updatedUser) =>
              console.log("Updated Faculty Info:", updatedUser)
            }
          />

          <UserAddressCard
            address={facultyProfileData.address}
            onSave={(updatedAddress) =>
              console.log("Updated Faculty Address:", updatedAddress)
            }
          />


        </div>
      </div>
    </>
  );
};

export default FacultyDetail;
