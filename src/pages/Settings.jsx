import { useState } from 'react'

function Settings() {
  const [notifications, setNotifications] = useState(true)
  return (
    <div>
      <span className="eyebrow">Preferences</span>
      <h1>Settings</h1>
      <label className="setting-row">
        <span><strong>Email notifications</strong><small>Receive course updates and reminders</small></span>
        <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
      </label>
    </div>
  )
}

export default Settings
