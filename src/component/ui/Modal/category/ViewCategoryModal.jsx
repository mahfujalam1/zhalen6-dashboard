import React from "react";
import { Modal } from "antd";

const ViewCategoryModal = ({ visible, onCancel, category }) => {
  return (
    <Modal
      title="View Category"
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      {category && (
        <div className="flex flex-col items-center gap-4 py-4">
          <img
            src={category.image}
            alt="category"
            className="h-28 w-28 rounded-full object-cover ring-1 ring-gray-200"
          />
          <h2 className="text-lg font-semibold">{category.name}</h2>
        </div>
      )}
    </Modal>
  );
};

export default ViewCategoryModal;
