import React, { useState } from "react";
import {
  Table,
  Button,
  Popconfirm,
  Modal,
  Tag,
  Avatar,
  Typography,
  Descriptions,
  message,
  Space,
} from "antd";
import {
  EyeOutlined,
  DeleteOutlined,
  FilePdfOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { sellerDemoData } from "../../constant/managementData";

const { Title, Text } = Typography;

const STATUS_COLOR = {
  Active: "green",
  Inactive: "red",
  Pending: "orange",
};

export default function SellerManagement() {
  const [sellers, setSellers] = useState(sellerDemoData);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleDelete = (id) => {
    setSellers((prev) => prev.filter((s) => s._id !== id));
    message.success("Seller deleted successfully");
  };

  const handleView = (record) => {
    setSelectedSeller(record);
    setDetailOpen(true);
  };

  const columns = [
    {
      title: "S no.",
      dataIndex: "_id",
      key: "sno",
      render: (id) => (
        <Text className="text-gray-500 font-medium">#{id.split("-")[1]}</Text>
      ),
      width: 100,
    },
    {
      title: "Name",
      key: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar
            src={record.avatar}
            size={44}
            icon={<UserOutlined />}
            style={{ border: "2px solid #f0f0f0", flexShrink: 0 }}
          />
          <div>
            <div style={{ fontWeight: 600, color: "#111827", fontSize: 14 }}>
              {record.name}
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>{record.phone}</div>
          </div>
        </div>
      ),
      width: 220,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (email) => <Text style={{ color: "#4b5563" }}>{email}</Text>,
      responsive: ["md"],
    },
    {
      title: "Documents",
      dataIndex: "document",
      key: "document",
      align: "center",
      render: () => (
        <div
          style={{
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 36,
              height: 44,
              background: "#e5e7eb",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <FilePdfOutlined style={{ fontSize: 18, color: "#6b7280" }} />
            <div
              style={{
                position: "absolute",
                bottom: 2,
                background: "#ef4444",
                borderRadius: 2,
                padding: "1px 4px",
                fontSize: 8,
                color: "#fff",
                fontWeight: 700,
                letterSpacing: 0.5,
              }}
            >
              PDF
            </div>
          </div>
        </div>
      ),
      responsive: ["lg"],
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
      render: (loc) => <Text style={{ color: "#4b5563" }}>{loc}</Text>,
      responsive: ["lg"],
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={STATUS_COLOR[status]}
          style={{ borderRadius: 20, padding: "2px 10px" }}
        >
          {status}
        </Tag>
      ),
      responsive: ["md"],
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Space size={8}>
          <Button
            type="text"
            icon={<EyeOutlined style={{ fontSize: 18, color: "#6b7280" }} />}
            onClick={() => handleView(record)}
            style={{ borderRadius: 8 }}
          />
          <Popconfirm
            title="Delete Seller"
            description="Are you sure you want to delete this seller?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes, Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
            placement="topRight"
          >
            <Button
              type="text"
              icon={
                <DeleteOutlined style={{ fontSize: 18, color: "#ef4444" }} />
              }
              style={{ borderRadius: 8 }}
            />
          </Popconfirm>
        </Space>
      ),
      width: 100,
    },
  ];

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Title level={5} style={{ margin: 0, color: "#111827" }}>
          Seller Management
        </Title>
        <Tag color="blue" style={{ borderRadius: 20 }}>
          {sellers.length} Sellers
        </Tag>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={sellers}
        rowKey="_id"
        pagination={{ pageSize: 8, size: "small" }}
        scroll={{ x: 600 }}
        rowClassName={() => "hover:bg-gray-50"}
        size="middle"
      />

      {/* Detail Modal */}
      <Modal
        open={detailOpen}
        onCancel={() => setDetailOpen(false)}
        footer={null}
        width={520}
        centered
        styles={{ header: { borderBottom: "1px solid #f3f4f6" } }}
        title={
          <span style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>
            Seller Details
          </span>
        }
      >
        {selectedSeller && (
          <div>
            {/* Profile Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 0 20px",
                borderBottom: "1px solid #f3f4f6",
                marginBottom: 20,
              }}
            >
              <Avatar
                src={selectedSeller.avatar}
                size={72}
                icon={<UserOutlined />}
                style={{ border: "3px solid #e5e7eb" }}
              />
              <div>
                <Title level={4} style={{ margin: 0, color: "#111827" }}>
                  {selectedSeller.name}
                </Title>
                <Text style={{ color: "#6b7280" }}>{selectedSeller.email}</Text>
                <div style={{ marginTop: 6 }}>
                  <Tag color={STATUS_COLOR[selectedSeller.status]}>
                    {selectedSeller.status}
                  </Tag>
                </div>
              </div>
            </div>

            {/* Details */}
            <Descriptions
              column={1}
              size="small"
              labelStyle={{ color: "#6b7280", fontWeight: 500, width: 130 }}
              contentStyle={{ color: "#111827" }}
            >
              <Descriptions.Item label="Seller ID">
                {selectedSeller._id}
              </Descriptions.Item>
              <Descriptions.Item label="Phone">
                {selectedSeller.phone}
              </Descriptions.Item>
              <Descriptions.Item label="Location">
                {selectedSeller.location}
              </Descriptions.Item>
              <Descriptions.Item label="Join Date">
                {selectedSeller.joinDate}
              </Descriptions.Item>
              <Descriptions.Item label="Total Products">
                {selectedSeller.totalProducts}
              </Descriptions.Item>
              <Descriptions.Item label="Total Sales">
                ${selectedSeller.totalSales.toLocaleString()}
              </Descriptions.Item>
              <Descriptions.Item label="Document">
                <Button
                  size="small"
                  icon={<FilePdfOutlined />}
                  style={{ color: "#ef4444", borderColor: "#fca5a5" }}
                >
                  {selectedSeller.document}
                </Button>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
}
