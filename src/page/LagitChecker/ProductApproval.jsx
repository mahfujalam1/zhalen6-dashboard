import React, { useState } from "react";
import { Typography, Tag, message } from "antd";
import { ShoppingOutlined } from "@ant-design/icons";
import { productDemoData } from "./productData";
import ProductDetailModal from "../../component/ui/Modal/ProductModalDetails";
import ProductApprovalTable from "./ProductApprovalTable";

const { Title } = Typography;

export default function ProductApproval() {
  const [products, setProducts] = useState(productDemoData);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const handleApprove = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, status: "Approved" } : p)),
    );
    message.success("Product approved successfully!");
  };

  const handleReject = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, status: "Rejected" } : p)),
    );
    message.error("Product rejected.");
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setDetailOpen(true);
  };

  const pendingCount = products.filter((p) => p.status === "Pending").length;
  const approvedCount = products.filter((p) => p.status === "Approved").length;
  const rejectedCount = products.filter((p) => p.status === "Rejected").length;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 16,
        border: "1px solid #e5e7eb",
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "14px 20px",
          borderBottom: "1px solid #f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 36,
              height: 36,
              background: "#fff7ed",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ShoppingOutlined style={{ color: "#f59e0b", fontSize: 18 }} />
          </div>
          <Title level={5} style={{ margin: 0, color: "#111827" }}>
            Product Approval
          </Title>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Tag
            style={{
              borderRadius: 20,
              margin: 0,
              padding: "2px 10px",
              background: "#fffbeb",
              color: "#f59e0b",
              border: "1px solid #fde68a",
              fontWeight: 600,
            }}
          >
            {pendingCount} Pending
          </Tag>
          <Tag
            style={{
              borderRadius: 20,
              margin: 0,
              padding: "2px 10px",
              background: "#ecfdf5",
              color: "#10b981",
              border: "1px solid #6ee7b7",
              fontWeight: 600,
            }}
          >
            {approvedCount} Approved
          </Tag>
          <Tag
            style={{
              borderRadius: 20,
              margin: 0,
              padding: "2px 10px",
              background: "#fef2f2",
              color: "#ef4444",
              border: "1px solid #fca5a5",
              fontWeight: 600,
            }}
          >
            {rejectedCount} Rejected
          </Tag>
        </div>
      </div>

      {/* Table */}
      <ProductApprovalTable
        products={products}
        onApprove={handleApprove}
        onReject={handleReject}
        onViewDetails={handleViewDetails}
      />

      {/* Detail Modal */}
      <ProductDetailModal
        open={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
