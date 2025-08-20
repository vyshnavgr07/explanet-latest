import { useState } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";

export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  instagram?: string;
}

export interface UserMetaProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  role: string;
  location: string;
  image: string;
  socialLinks: SocialLinks;
  onSave?: (data: any) => void;
}

export default function UserMetaCard({
  firstName,
  lastName,
  email,
  phone,
  bio,
  role,
  location,
  image,
  socialLinks,
  onSave,
}: UserMetaProps) {
  const { isOpen, openModal, closeModal } = useModal();
  const [formData, setFormData] = useState({
    firstName,
    lastName,
    email,
    phone,
    bio,
    ...socialLinks,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = () => {
    if (onSave) {
      onSave(formData);
    } else {
      console.log("Saved Data:", formData);
    }
    closeModal();
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col items-center w-full gap-6 xl:flex-row">
            <div className="w-20 h-20 overflow-hidden border border-gray-200 rounded-full dark:border-gray-800">
              <img src={image} alt="user" />
            </div>
            <div className="order-3 xl:order-2">
              <h4 className="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
                {firstName} {lastName}
              </h4>
              <div className="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {role}
                </p>
                <div className="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {location}
                </p>
              </div>
            </div>
            <div className="flex items-center order-2 gap-2 grow xl:order-3 xl:justify-end">
              {socialLinks.facebook && (
                <a href={socialLinks.facebook} target="_blank" rel="noopener" className="social-btn">
                  FB
                </a>
              )}
              {socialLinks.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noopener" className="social-btn">
                  X
                </a>
              )}
              {socialLinks.linkedin && (
                <a href={socialLinks.linkedin} target="_blank" rel="noopener" className="social-btn">
                  IN
                </a>
              )}
              {socialLinks.instagram && (
                <a href={socialLinks.instagram} target="_blank" rel="noopener" className="social-btn">
                  IG
                </a>
              )}
            </div>
          </div>
          <button onClick={openModal} className="edit-btn">
            Edit
          </button>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="relative w-full max-w-[700px] overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-11">
          <div className="px-2 pr-14">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Personal Information
            </h4>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
              Update your details to keep your profile up-to-date.
            </p>
          </div>
          <form className="flex flex-col">
            <div className="custom-scrollbar h-[450px] overflow-y-auto px-2 pb-3">
              <div>
                <h5 className="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
                  Social Links
                </h5>
                <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                  <div>
                    <Label>Facebook</Label>
                    <Input name="facebook" type="text" value={formData.facebook || ""} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>X.com</Label>
                    <Input name="twitter" type="text" value={formData.twitter || ""} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>LinkedIn</Label>
                    <Input name="linkedin" type="text" value={formData.linkedin || ""} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>Instagram</Label>
                    <Input name="instagram" type="text" value={formData.instagram || ""} onChange={handleChange} />
                  </div>
                </div>
              </div>

              <div className="mt-7">
                <h5 className="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
                  Personal Information
                </h5>
                <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                  <div>
                    <Label>First Name</Label>
                    <Input name="firstName" type="text" value={formData.firstName} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input name="lastName" type="text" value={formData.lastName} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>Email Address</Label>
                    <Input name="email" type="email" value={formData.email} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input name="phone" type="text" value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="col-span-2">
                    <Label>Bio</Label>
                    <Input name="bio" type="text" value={formData.bio} onChange={handleChange} />
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <Button size="sm" variant="outline" onClick={closeModal}>
                Close
              </Button>
              <Button size="sm" onClick={handleSave}>
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
}
