import { useState } from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import Input from "../form/input/InputField";
import Label from "../form/Label";

interface Address {
  country: string;
  cityState: string;
  postalCode: string;
  taxId: string;
}

interface UserAddressCardProps {
  address: Address;
  onSave: (updatedAddress: Address) => void;
}

export default function UserAddressCard({ address, onSave }: UserAddressCardProps) {
  const { isOpen, openModal, closeModal } = useModal();
  const [formData, setFormData] = useState<Address>(address);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave(formData);
    closeModal();
  };

  return (
    <>
      <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
              Address
            </h4>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
              <AddressField label="Country" value={address.country} />
              <AddressField label="City/State" value={address.cityState} />
              <AddressField label="Postal Code" value={address.postalCode} />
              <AddressField label="TAX ID" value={address.taxId} />
            </div>
          </div>

          <Button onClick={openModal} variant="outline">
            Edit
          </Button>
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[700px] m-4">
        <div className="relative w-full p-4 overflow-y-auto bg-white no-scrollbar rounded-3xl dark:bg-gray-900 lg:p-11">
          <div className="px-2 pr-14">
            <h4 className="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Address
            </h4>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
              Update your details to keep your profile up-to-date.
            </p>
          </div>

          <form className="flex flex-col">
            <div className="px-2 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <FormInput
                  name="country"
                  label="Country"
                  value={formData.country}
                  onChange={handleChange}
                />
                <FormInput
                  name="cityState"
                  label="City/State"
                  value={formData.cityState}
                  onChange={handleChange}
                />
                <FormInput
                  name="postalCode"
                  label="Postal Code"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
                <FormInput
                  name="taxId"
                  label="TAX ID"
                  value={formData.taxId}
                  onChange={handleChange}
                />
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

// Helper Components

const AddressField = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">{label}</p>
    <p className="text-sm font-medium text-gray-800 dark:text-white/90">{value}</p>
  </div>
);

const FormInput = ({
  name,
  label,
  value,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => (
  <div>
    <Label>{label}</Label>
    <Input type="text" name={name} value={value} onChange={onChange} />
  </div>
);
