import { useState } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  social: {
    facebook?: string;
    x?: string;
    linkedin?: string;
    instagram?: string;
  };
}

interface UserInfoCardProps {
  user: UserInfo;
  onSave: (updatedUser: UserInfo) => void;
}

export default function UserInfoCard({ user, onSave }: UserInfoCardProps) {
  const { isOpen, openModal, closeModal } = useModal();

  const [formData, setFormData] = useState<UserInfo>(user);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (["facebook", "x", "linkedin", "instagram"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        social: {
          ...prev.social,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSave = () => {
    onSave(formData);
    closeModal();
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Personal Information
          </h4>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            <InfoField label="First Name" value={user.firstName} />
            <InfoField label="Last Name" value={user.lastName} />
            <InfoField label="Email address" value={user.email} />
            <InfoField label="Phone" value={user.phone} />
            <InfoField label="Bio" value={user.bio} />
          </div>
        </div>

        <Button onClick={openModal} variant="outline">
          Edit
        </Button>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-3xl bg-white p-4 dark:bg-gray-900 lg:p-11">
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
              <Section title="Social Links">
                <SocialInput name="facebook" label="Facebook" value={formData.social.facebook || ""} onChange={handleChange} />
                <SocialInput name="x" label="X.com" value={formData.social.x || ""} onChange={handleChange} />
                <SocialInput name="linkedin" label="LinkedIn" value={formData.social.linkedin || ""} onChange={handleChange} />
                <SocialInput name="instagram" label="Instagram" value={formData.social.instagram || ""} onChange={handleChange} />
              </Section>

              <Section title="Personal Information">
                <TextInput name="firstName" label="First Name" value={formData.firstName} onChange={handleChange} />
                <TextInput name="lastName" label="Last Name" value={formData.lastName} onChange={handleChange} />
                <TextInput name="email" label="Email Address" value={formData.email} onChange={handleChange} />
                <TextInput name="phone" label="Phone" value={formData.phone} onChange={handleChange} />
                <TextInput name="bio" label="Bio" value={formData.bio} onChange={handleChange} fullWidth />
              </Section>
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
    </div>
  );
}

// Helper Components
const InfoField = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">{label}</p>
    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{value}</p>
  </div>
);

const TextInput = ({
  name,
  label,
  value,
  onChange,
  fullWidth = false,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fullWidth?: boolean;
}) => (
  <div className={fullWidth ? "col-span-2" : "col-span-2 lg:col-span-1"}>
    <Label>{label}</Label>
    <Input type="text" name={name} value={value} onChange={onChange} />
  </div>
);

const SocialInput = TextInput;

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div className="mb-7">
    <h5 className="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
      {title}
    </h5>
    <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">{children}</div>
  </div>
);
