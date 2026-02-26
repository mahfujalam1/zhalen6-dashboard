import React, { useState } from "react";
import {
  Table,
  Button,
  Popconfirm,
  Modal,
  Tag,
  Typography,
  Descriptions,
  message,
  Space,
  Image,
  Badge,
} from "antd";
import {
  CheckOutlined,
  CloseOutlined,
  EyeOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";
import { productDemoData } from "../../constant/managementData";

const { Title, Text } = Typography;

const STATUS_COLOR = {
  Pending: "orange",
  Accepted: "green",
  Rejected: "red",
};

export default function ProductManagement() {
  const [products, setProducts] = useState(productDemoData);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleAccept = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, status: "Accepted" } : p)),
    );
    message.success("Product accepted successfully");
  };

  const handleReject = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, status: "Rejected" } : p)),
    );
    message.error("Product rejected");
  };

  const handleView = (record) => {
    setSelectedProduct(record);
    setDetailOpen(true);
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
      key: "id",
      render: (id) => (
        <Text style={{ color: "#6b7280", fontWeight: 500 }}>
          #{id.split("-")[1]}
        </Text>
      ),
      width: 90,
    },
    {
      title: "Products Name",
      key: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 64,
              height: 50,
              background: "#f3f4f6",
              borderRadius: 8,
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              cursor: "pointer",
            }}
            onClick={() => handleView(record)}
          >
            <ShoppingOutlined style={{ fontSize: 24, color: "#d1d5db" }} />
          </div>
          <div>
            <div
              style={{
                fontWeight: 600,
                color: "#111827",
                fontSize: 14,
                cursor: "pointer",
              }}
              onClick={() => handleView(record)}
            >
              {record.name}
            </div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>
              {record.sellerName}
            </div>
          </div>
        </div>
      ),
      width: 240,
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat) => <Text style={{ color: "#4b5563" }}>{cat}</Text>,
      responsive: ["md"],
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price) => (
        <Text style={{ fontWeight: 600, color: "#111827" }}>$ {price}</Text>
      ),
      align: "center",
      responsive: ["sm"],
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={STATUS_COLOR[status]} style={{ borderRadius: 20 }}>
          {status}
        </Tag>
      ),
      responsive: ["md"],
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      width: 260,
      render: (_, record) => (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            flexWrap: "nowrap",
          }}
        >
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => handleView(record)}
            style={{
              borderRadius: 20,
              height: 32,
              width: 32,
            }}
          />

          {record.status === "Pending" ? (
            <>
              <Popconfirm
                title="Accept Product"
                description="Accept this product listing?"
                onConfirm={() => handleAccept(record._id)}
                okText="Yes, Accept"
                cancelText="Cancel"
                okButtonProps={{
                  style: { background: "#16a34a", borderColor: "#16a34a" },
                }}
              >
                <Button
                  size="small"
                  icon={<CheckOutlined />}
                  style={{
                    background: "#dcfce7",
                    color: "#16a34a",
                    border: "none",
                    borderRadius: 20,
                    fontWeight: 600,
                    height: 32,
                  }}
                >
                  Accept
                </Button>
              </Popconfirm>

              <Popconfirm
                title="Reject Product"
                description="Reject this product listing?"
                onConfirm={() => handleReject(record._id)}
                okText="Yes, Reject"
                cancelText="Cancel"
                okButtonProps={{ danger: true }}
              >
                <Button
                  size="small"
                  icon={<CloseOutlined />}
                  style={{
                    background: "#fee2e2",
                    color: "#dc2626",
                    border: "none",
                    borderRadius: 20,
                    fontWeight: 600,
                    height: 32,
                  }}
                >
                  Reject
                </Button>
              </Popconfirm>
            </>
          ) : (
            <Tag
              color={STATUS_COLOR[record.status]}
              style={{ borderRadius: 20, margin: 0 }}
            >
              {record.status}
            </Tag>
          )}
        </div>
      ),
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
          Product Management
        </Title>
        <Space size={8}>
          <Badge
            count={products.filter((p) => p.status === "Pending").length}
            style={{ background: "#f59e0b" }}
          />
          <Tag color="orange" style={{ borderRadius: 20 }}>
            {products.filter((p) => p.status === "Pending").length} Pending
          </Tag>
        </Space>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={products}
        rowKey="_id"
        pagination={{ pageSize: 8, size: "small" }}
        scroll={{ x: 600 }}
        size="middle"
      />

      {/* Detail Modal */}
      <Modal
        open={detailOpen}
        onCancel={() => setDetailOpen(false)}
        footer={
          selectedProduct?.status === "Pending"
            ? [
                <Popconfirm
                  key="reject"
                  title="Reject this product?"
                  onConfirm={() => {
                    handleReject(selectedProduct._id);
                    setDetailOpen(false);
                  }}
                  okText="Yes, Reject"
                  cancelText="Cancel"
                  okButtonProps={{ danger: true }}
                >
                  <Button danger>Reject</Button>
                </Popconfirm>,
                <Popconfirm
                  key="accept"
                  title="Accept this product?"
                  onConfirm={() => {
                    handleAccept(selectedProduct._id);
                    setDetailOpen(false);
                  }}
                  okText="Yes, Accept"
                  cancelText="Cancel"
                  okButtonProps={{
                    style: { background: "#16a34a", borderColor: "#16a34a" },
                  }}
                >
                  <Button
                    style={{
                      background: "#16a34a",
                      borderColor: "#16a34a",
                      color: "#fff",
                    }}
                  >
                    Accept
                  </Button>
                </Popconfirm>,
              ]
            : null
        }
        width={520}
        centered
        title={
          <span style={{ fontWeight: 700, fontSize: 16, color: "#111827" }}>
            Product Details
          </span>
        }
      >
        {selectedProduct && (
          <div>
            {/* Product Image */}
            <div
              style={{
                width: "100%",
                height: 160,
                background: "#f3f4f6",
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 20,
              }}
            >
              <ShoppingOutlined style={{ fontSize: 56, color: "#d1d5db" }} />
            </div>

            {/* Header Info */}
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Title level={4} style={{ margin: 0, color: "#111827" }}>
                  {selectedProduct.name}
                </Title>
                <Tag color={STATUS_COLOR[selectedProduct.status]}>
                  {selectedProduct.status}
                </Tag>
              </div>
              <Text style={{ color: "#6b7280", fontSize: 13 }}>
                by {selectedProduct.sellerName}
              </Text>
            </div>

            {/* Description */}
            <div
              style={{
                background: "#f9fafb",
                borderRadius: 8,
                padding: "10px 14px",
                marginBottom: 16,
                color: "#4b5563",
                fontSize: 13,
                lineHeight: 1.6,
              }}
            >
              {selectedProduct.description}
            </div>

            {/* Details */}
            <Descriptions
              column={2}
              size="small"
              labelStyle={{ color: "#6b7280", fontWeight: 500 }}
              contentStyle={{ color: "#111827" }}
            >
              <Descriptions.Item label="Product ID">
                {selectedProduct._id}
              </Descriptions.Item>
              <Descriptions.Item label="Category">
                {selectedProduct.category}
              </Descriptions.Item>
              <Descriptions.Item label="Price">
                <Text style={{ fontWeight: 700, color: "#16a34a" }}>
                  ${selectedProduct.price}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="Stock">
                {selectedProduct.stock} pcs
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  );
}
