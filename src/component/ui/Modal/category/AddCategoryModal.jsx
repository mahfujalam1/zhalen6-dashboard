import React, { useState, useEffect } from "react";
import { Modal, Input, Button, Form, message } from "antd";
import { useCreateCategoryMutation } from "../../../../redux/features/categories/categories";

const AddCategoryModal = ({ visible, onCancel }) => {
  const [form] = Form.useForm();
  const [preview, setPreview] = useState(null);
  const [createCategory, { isLoading }] = useCreateCategoryMutation();

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleSubmit = async () => {
    try {
      const { categoryName, categoryImage } = await form.validateFields();

      const fd = new FormData();
      fd.append("name", categoryName.trim());
      fd.append("image", categoryImage);

      await createCategory(fd).unwrap();

      message.success("Category created");
      form.resetFields();
      setPreview(null);
      onCancel();
    } catch (err) {
      if (err?.errorFields) return;
      message.error(err?.data?.message || "Failed to create category");
    }
  };

  return (
    <Modal
      title="Add Category"
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Category Image" required>
          <div className="relative flex h-36 w-full items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="h-24 w-24 rounded-full object-cover ring-1 ring-gray-200"
              />
            ) : (
              <span className="text-sm text-gray-500">Browse Image</span>
            )}

            <Form.Item
              name="categoryImage"
              getValueFromEvent={(e) => {
                const file = e?.target?.files?.[0] || null;
                if (file) {
                  const url = URL.createObjectURL(file);
                  if (preview) URL.revokeObjectURL(preview);
                  setPreview(url);
                }
                return file;
              }}
              rules={[{ required: true, message: "Please upload an image!" }]}
              noStyle
            >
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </Form.Item>
          </div>
        </Form.Item>

        <Form.Item
          label="Category Name"
          name="categoryName"
          rules={[
            { required: true, message: "Please input the category name!" },
          ]}
        >
          <Input placeholder="Perfume" />
        </Form.Item>

        <Button
          type="primary"
          className="w-full"
          onClick={handleSubmit}
          loading={isLoading}
        >
          Submit
        </Button>
      </Form>
    </Modal>
  );
};

export default AddCategoryModal;
