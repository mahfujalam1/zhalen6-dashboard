import React, { useState } from "react";
import { Button, Table, Popconfirm, message } from "antd";
import { Delete, Pen, Eye, Plus } from "lucide-react";
import ViewCategoryModal from "../../component/ui/Modal/category/ViewCategoryModal";
import AddCategoryModal from "../../component/ui/Modal/AddCategoryModal";
import EditCategoryModal from "../../component/ui/Modal/category/EditCategoryModal";

const CategoryPage = () => {
  // 🔥 Static JSON Data
  const [categories, setCategories] = useState([
    {
      _id: "1",
      name: "Perfume",
      image: "https://via.placeholder.com/100",
    },
    {
      _id: "2",
      name: "Shoes",
      image: "https://via.placeholder.com/100",
    },
  ]);

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const showEditModal = (category) => {
    setSelectedCategory(category);
    setIsEditModalVisible(true);
  };

  const showViewModal = (category) => {
    setSelectedCategory(category);
    setIsViewModalVisible(true);
  };

  const handleConfirmDelete = (id) => {
    const updated = categories.filter((item) => item._id !== id);
    setCategories(updated);
    message.success("Category deleted successfully");
  };

  const handleCloseModals = () => {
    setIsAddModalVisible(false);
    setIsEditModalVisible(false);
    setIsViewModalVisible(false);
    setSelectedCategory(null);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center pb-6">
        <h2 className="text-xl font-semibold">Category List</h2>

        <Button
          type="primary"
          className="bg-color"
          icon={<Plus size={16} />}
          onClick={() => setIsAddModalVisible(true)}
        >
          Add Category
        </Button>
      </div>

      <Table
        rowKey="_id"
        bordered
        dataSource={categories}
        pagination={{ pageSize: 5 }}
        columns={[
          {
            title: "S.NO",
            render: (_, __, index) => index + 1,
            width: 80,
          },
          {
            title: "Category Name",
            dataIndex: "name",
          },
          {
            title: "Category Image",
            dataIndex: "image",
            render: (image) => (
              <img
                src={image}
                alt="category"
                className="w-12 h-12 rounded-full object-cover border"
              />
            ),
          },
          {
            title: "Action",
            render: (_, record) => (
              <div className="flex gap-2">
                <Button onClick={() => showViewModal(record)}>
                  <Eye size={16} />
                </Button>

                <Button onClick={() => showEditModal(record)}>
                  <Pen size={16} />
                </Button>

                <Popconfirm
                  title="Are you sure to delete?"
                  onConfirm={() => handleConfirmDelete(record._id)}
                >
                  <Button danger>
                    <Delete size={16} />
                  </Button>
                </Popconfirm>
              </div>
            ),
          },
        ]}
      />

      <AddCategoryModal
        visible={isAddModalVisible}
        onCancel={handleCloseModals}
      />

      {isEditModalVisible && (
        <EditCategoryModal
          visible={isEditModalVisible}
          onCancel={handleCloseModals}
          category={selectedCategory}
        />
      )}

      {isViewModalVisible && (
        <ViewCategoryModal
          visible={isViewModalVisible}
          onCancel={handleCloseModals}
          category={selectedCategory}
        />
      )}
    </div>
  );
};

export default CategoryPage;
