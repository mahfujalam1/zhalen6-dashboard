"use client";
import React, { useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { Popconfirm, Button } from "antd";
import AddCategoryModal from "../../component/ui/Modal/AddCategoryModal";

export default function Templates() {
  const [open, setOpen] = useState(false);

  // ✅ Static JSON Data
  const templates = [
    {
      _id: "1",
      image: "https://via.placeholder.com/150",
      title: "Business Template",
      price: 25,
      createdAt: "2026-02-20",
    },
    {
      _id: "2",
      image: "https://via.placeholder.com/150",
      title: "Portfolio Template",
      price: 35,
      createdAt: "2026-02-18",
    },
    {
      _id: "3",
      image: "https://via.placeholder.com/150",
      title: "Ecommerce Template",
      price: 45,
      createdAt: "2026-02-15",
    },
  ];

  const handleConfirmDelete = (id) => {
    console.log("Delete ID:", id);
  };

  return (
    <div className="p-6">
      {/* Upload Button */}
      <div className="flex justify-end pb-3">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
        >
          <Upload className="w-5 h-5 mr-2" />
          Upload Template
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-5 font-semibold">SN</th>
              <th className="py-3 px-5 font-semibold">Image</th>
              <th className="py-3 px-5 font-semibold">Title</th>
              <th className="py-3 px-5 font-semibold">Price</th>
              <th className="py-3 px-5 font-semibold">Date</th>
              <th className="py-3 px-5 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {templates.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-6 text-center text-gray-500">
                  No templates available.
                </td>
              </tr>
            ) : (
              templates.map((item, index) => (
                <tr
                  key={item._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 px-5">{index + 1}</td>

                  <td className="py-3 px-5">
                    <img
                      src={item.image}
                      alt="Template"
                      className="w-16 h-16 object-cover rounded-md border"
                    />
                  </td>

                  <td className="py-3 px-5">{item.title}</td>
                  <td className="py-3 px-5">${item.price}</td>
                  <td className="py-3 px-5">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>

                  <td className="py-3 px-5 text-center">
                    <Popconfirm
                      title="Are you sure you want to delete?"
                      okText="Yes"
                      cancelText="No"
                      okButtonProps={{ danger: true }}
                      onConfirm={() => handleConfirmDelete(item._id)}
                    >
                      <Button danger>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </Popconfirm>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AddCategoryModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
