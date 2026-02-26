import React, { useState, useEffect } from "react";
import { Modal, Input, Button, Form, message } from "antd";
import { useUpdateCategoryMutation } from "../../../../redux/features/categories/categories";

const EditCategoryModal = ({ visible, onCancel, category }) => {
  const [form] = Form.useForm();
  const [preview, setPreview] = useState(null);
  const [updateCategory, { isLoading }] = useUpdateCategoryMutation();

  useEffect(() => {
    if (category) {
      form.setFieldsValue({
        categoryName: category.name,
      });
      setPreview(category.image);
    }
  }, [category, form]);

  const handleSubmit = async () => {
    try {
      const { categoryName } = await form.validateFields();
      const imageFile = form.getFieldValue("categoryImage");

      const fd = new FormData();
      fd.append("name", categoryName.trim());

      if (imageFile instanceof File) {
        fd.append("image", imageFile);
      }

      await updateCategory({ id: category._id, data: fd }).unwrap();

      message.success("Category updated");
      onCancel();
    } catch (err) {
      if (err?.errorFields) return;
      message.error(err?.data?.message || "Failed to update category");
    }
  };

  return (
    <Modal
      title="Edit Category"
      open={visible}
      onCancel={onCancel}
      footer={null}
    >
      <Form form={form} layout="vertical">
        <Form.Item label="Category Image">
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
                  setPreview(url);
                }
                return file;
              }}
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
          <Input placeholder="Food" />
        </Form.Item>

        <Button
          type="primary"
          className="w-full"
          onClick={handleSubmit}
          loading={isLoading}
        >
          Update
        </Button>
      </Form>
    </Modal>
  );
};

export default EditCategoryModal;
