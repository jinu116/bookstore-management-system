import React, { useEffect, useState } from "react";
import { Book, ShoppingCart, BarChart2, Calendar, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import bgImage from "../book.jpg"; // Background Image

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  const cards = [
    {
      title: "Products",
      icon: <Book size={26} />,
      description: "Manage inventory and stock",
      link: "/dashboard/products",
      color: "rgba(189, 224, 254, 0.75)",
    },
    {
      title: "Sales",
      icon: <ShoppingCart size={26} />,
      description: "Track and record sales",
      link: "/dashboard/sales/list",
      color: "rgba(168, 218, 220, 0.75)",
    },
    {
      title: "Reports",
      icon: <BarChart2 size={26} />,
      description: "View business insights",
      link: "/dashboard/reports",
      color: "rgba(200, 230, 201, 0.75)",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        padding: "2.5rem",
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(240, 248, 255, 0.78)",
          backdropFilter: "blur(3px)",
          zIndex: 0,
        }}
      ></div>

      {/* CONTENT */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Date & Time */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "30px",
            display: "flex",
            gap: "0.75rem",
            alignItems: "center",
            background: "rgba(255,255,255,0.8)",
            padding: "10px 14px",
            borderRadius: "14px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            fontWeight: 600,
          }}
        >
          <Calendar size={18} />
          {currentTime.toLocaleDateString()}
          <Clock size={18} />
          {currentTime.toLocaleTimeString()}
        </div>

        {/* Header */}
        <h1
          style={{
            fontSize: "2.6rem",
            fontWeight: 700,
            color: "#0a3d62",
            marginBottom: "0.25rem",
          }}
        >
          ShelfMaster Dashboard
        </h1>

        <p style={{ fontSize: "1.1rem", color: "#3c6382" }}>
          Welcome back! Choose an option below.
        </p>

        {/* Cards */}
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            flexWrap: "wrap",
            marginTop: "2rem",
          }}
        >
          {cards.map((card) => (
            <div
              key={card.title}
              onClick={() => navigate(card.link)}
              style={{
                flex: "1 1 260px",
                padding: "1.7rem",
                borderRadius: "18px",
                background: card.color,
                cursor: "pointer",
                boxShadow: "0 6px 15px rgba(0,0,0,0.12)",
                transition: "0.2s",
                backdropFilter: "blur(2px)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-6px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <div style={{ display: "flex", alignItems: "center", gap: ".7rem", marginBottom: "1rem" }}>
                {card.icon}
                <h2 style={{ margin: 0, fontWeight: 600 }}>{card.title}</h2>
              </div>
              <p style={{ margin: 0, color: "#0a3d62" }}>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
