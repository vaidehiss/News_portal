export default function SkeletonLoader() {
  return (
    <div style={{
      background: "#ffffff",
      border: "1px solid #e2e2ee",
      borderRadius: "16px",
      padding: "24px",
      overflow: "hidden",
      position: "relative",
    }}>
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "3px",
        background: "#e2e2ee",
        borderRadius: "16px 16px 0 0",
      }} />
      <div style={{
        width: "80px", height: "22px",
        background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)",
        backgroundSize: "400px 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "99px",
        marginBottom: "16px",
      }} />
      <div style={{
        width: "90%", height: "22px",
        background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)",
        backgroundSize: "400px 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "6px",
        marginBottom: "8px",
      }} />
      <div style={{
        width: "60%", height: "22px",
        background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)",
        backgroundSize: "400px 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "6px",
        marginBottom: "16px",
      }} />
      <div style={{
        width: "100%", height: "14px",
        background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)",
        backgroundSize: "400px 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "6px",
        marginBottom: "8px",
      }} />
      <div style={{
        width: "75%", height: "14px",
        background: "linear-gradient(90deg, #f0f0f8 25%, #e2e2ee 50%, #f0f0f8 75%)",
        backgroundSize: "400px 100%",
        animation: "shimmer 1.5s infinite",
        borderRadius: "6px",
      }} />
    </div>
  );
}
