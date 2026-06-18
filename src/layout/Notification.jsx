import { useEffect, useState } from "react";
import { getNotificationDataApi } from "../apis/apiFunctions";

const Notification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getNotificationDataApi();
        setNotifications(response?.message || []);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };
    fetchData();
  }, []);

  // Helper function to convert URLs into clickable links
  const renderMessageWithLinks = (message) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return message.split(urlRegex).map((part, index) =>
      urlRegex.test(part) ? (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#37DD00] underline hover:text-[#5ed134] transition-colors duration-200"
        >
          Click here
        </a>
      ) : (
        part
      )
    );
  };

  return (
    <div className="absolute top-20 right-5 w-80 sm:w-96 border-[#2e7217] bg-[#131b16] border-[1px] rounded-2xl shadow-lg text-white p-4 z-50 ">
      <h2 className="text-lg font-bold mb-3">Notifications</h2>
      <div className="max-h-64 overflow-y-auto no-scrollbar">
        <ul className="space-y-3">
          {notifications.length > 0 ? (
            notifications.map((notification, index) => (
              <li
                key={notification._id}
                className="flex items-center space-x-3 p-2 bg-[#272727] rounded-lg hover:bg-[#222222] transition-colors duration-200"
              >
                <div className="w-8 h-8 bg-[#37DD00] text-black font-bold flex items-center justify-center rounded-full">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">
                    {renderMessageWithLinks(notification.message)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(notification.createdAt).toLocaleString()}
                  </p>
                </div>
              </li>
            ))
          ) : (
            <p className="text-sm text-gray-400 text-center">
              No notifications available.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Notification;
