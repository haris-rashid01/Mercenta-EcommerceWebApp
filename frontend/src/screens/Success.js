import { CheckCircle } from "lucide-react";

const Success = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <CheckCircle
          style={{
            color: "#22c55e",
            width: "64px",
            height: "64px",
            margin: "0 auto 1rem",
          }}
        />
        <h1
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#1f2937",
            marginBottom: "0.5rem",
          }}
        >
          Payment Successful!
        </h1>
        <p
          style={{
            color: "#4b5563",
            marginBottom: "1.5rem",
            lineHeight: "1.5",
          }}
        >
          Thank you for your purchase 🎉 <br />
          Your order has been placed successfully.
        </p>
        <a
          href="/"
          style={{
            display: "inline-block",
            backgroundColor: "#22c55e",
            color: "#fff",
            padding: "0.75rem 1.5rem",
            borderRadius: "12px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "background-color 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#16a34a")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#22c55e")}
        >
          Continue Shopping
        </a>
      </div>
    </div>
  );
};

export default Success;
