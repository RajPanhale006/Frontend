// app/dashboard/layout.tsx

export default function DashboardLayout({
  children,
  analytics,
  notifications,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  notifications: React.ReactNode
}) {
  return (
    <div>
      <h1>Dashboard Layout</h1>

      {children}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={{ flex: 1 }}>
          {analytics}
        </div>

        <div style={{ flex: 1 }}>
          {notifications}
        </div>
      </div>
    </div>
  )
}