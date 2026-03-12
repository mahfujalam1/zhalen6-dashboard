import React from "react";
import { Table, Button, Typography, Popconfirm, Tag } from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";

const { Text } = Typography;

const STATUS_STYLE = {
  Pending: { color: "#f59e0b", bg: "#fffbeb", border: "#fde68a" },
  Approved: { color: "#10b981", bg: "#ecfdf5", border: "#6ee7b7" },
  Rejected: { color: "#ef4444", bg: "#fef2f2", border: "#fca5a5" },
};

export default function ProductApprovalTable({
  products,
  onApprove,
  onReject,
  onViewDetails,
}) {
  const columns = [
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>ID</span>,
      dataIndex: "_id",
      key: "id",
      width: 90,
      render: (id) => (
        <Text style={{ color: "#9ca3af", fontWeight: 500, fontSize: 13 }}>
          #{id.split("-")[1]}
        </Text>
      ),
    },
    {
      title: (
        <span style={{ color: "#6b7280", fontSize: 13 }}>Products Name</span>
      ),
      key: "name",
      width: 220,
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Product Thumbnail */}
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 8,
              overflow: "hidden",
              background: "#f3f4f6",
              flexShrink: 0,
              border: "1px solid #e5e7eb",
            }}
          >
            <img
              src={record.images[0]}
              alt={record.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/52x52?text=IMG";
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontWeight: 600,
                color: "#111827",
                fontSize: 13,
                lineHeight: 1.3,
              }}
            >
              {record.name}
            </div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>
              {record.subCategory}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Category</span>,
      dataIndex: "category",
      key: "category",
      width: 110,
      render: (cat) => (
        <Text style={{ color: "#4b5563", fontSize: 13 }}>{cat}</Text>
      ),
      responsive: ["md"],
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Price</span>,
      dataIndex: "price",
      key: "price",
      width: 90,
      render: (price) => (
        <Text style={{ fontWeight: 600, color: "#111827", fontSize: 13 }}>
          ${price}
        </Text>
      ),
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Brand</span>,
      dataIndex: "brand",
      key: "brand",
      width: 100,
      render: (brand) => (
        <Text style={{ color: "#4b5563", fontSize: 13 }}>{brand}</Text>
      ),
      responsive: ["lg"],
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Status</span>,
      dataIndex: "status",
      key: "status",
      width: 100,
      render: (status) => {
        const s = STATUS_STYLE[status];
        return (
          <span
            style={{
              display: "inline-block",
              padding: "2px 10px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
              background: s.bg,
              color: s.color,
              border: `1px solid ${s.border}`,
            }}
          >
            {status}
          </span>
        );
      },
      responsive: ["md"],
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Action</span>,
      key: "action",
      width: 160,
      render: (_, record) => (
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <Popconfirm
            title="Approve Product"
            description="Approve this product listing?"
            onConfirm={() => onApprove(record._id)}
            okText="Approve"
            cancelText="Cancel"
            okButtonProps={{
              style: { background: "#10b981", borderColor: "#10b981" },
            }}
            disabled={record.status === "Approved"}
          >
            <Button
              size="small"
              disabled={record.status === "Approved"}
              style={{
                borderRadius: 20,
                fontWeight: 600,
                fontSize: 12,
                height: 28,
                padding: "0 14px",
                background:
                  record.status === "Approved" ? "#d1fae5" : "#ecfdf5",
                color: record.status === "Approved" ? "#a7f3d0" : "#10b981",
                border: `1px solid ${record.status === "Approved" ? "#a7f3d0" : "#6ee7b7"}`,
                cursor:
                  record.status === "Approved" ? "not-allowed" : "pointer",
              }}
            >
              Approve
            </Button>
          </Popconfirm>

          <Popconfirm
            title="Reject Product"
            description="Are you sure to reject this product?"
            onConfirm={() => onReject(record._id)}
            okText="Reject"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
            disabled={record.status === "Rejected"}
          >
            <Button
              size="small"
              disabled={record.status === "Rejected"}
              style={{
                borderRadius: 20,
                fontWeight: 600,
                fontSize: 12,
                height: 28,
                padding: "0 14px",
                background:
                  record.status === "Rejected" ? "#fee2e2" : "#fef2f2",
                color: record.status === "Rejected" ? "#fca5a5" : "#ef4444",
                border: `1px solid ${record.status === "Rejected" ? "#fca5a5" : "#fca5a5"}`,
                cursor:
                  record.status === "Rejected" ? "not-allowed" : "pointer",
              }}
            >
              Reject
            </Button>
          </Popconfirm>
        </div>
      ),
    },
    {
      title: <span style={{ color: "#6b7280", fontSize: 13 }}>Details</span>,
      key: "details",
      width: 90,
      align: "center",
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          onClick={() => onViewDetails(record)}
          style={{
            color: "#6b7280",
            fontSize: 13,
            padding: 0,
            fontWeight: 500,
          }}
        >
          Details...
        </Button>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={products}
      rowKey="_id"
      pagination={{ pageSize: 8, size: "small" }}
      scroll={{ x: 700 }}
      size="middle"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
      rowClassName="product-row"
    />
  );
}
