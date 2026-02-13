"use client";

import { useEffect, useState } from "react";
import Pusher from "pusher-js";

interface ActivityLog {
  id: string;
  action: string;
  details: string | null;
  createdAt: string;
}

export default function ActivityFeed({ tenantId }: { tenantId: string }) {
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  useEffect(() => {
    // Initialize Pusher Client
    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    });

    // Subscribe to tenant channel
    const channel = pusher.subscribe(`tenant-${tenantId}`);

    // Bind to event
    channel.bind("activity-logged", (data: any) => {
      // data might be the raw object from DB, ensure dates are handled if needed
      setLogs((prev) => [data, ...prev]);
    });

    return () => {
      pusher.unsubscribe(`tenant-${tenantId}`);
    };
  }, [tenantId]);

  return (
    <div className="mt-8 p-4 border rounded shadow-sm bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
      <h3 className="text-lg font-semibold mb-4">Real-time Activity Feed</h3>
      <ul className="space-y-2">
        {logs.length === 0 && <li className="text-gray-500 italic">No recent activity...</li>}
        {logs.map((log) => (
          <li key={log.id} className="text-sm p-2 bg-gray-50 dark:bg-zinc-800 rounded flex justify-between">
            <span>
              <span className="font-bold text-blue-500">{log.action}</span>: {log.details}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(log.createdAt).toLocaleTimeString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
