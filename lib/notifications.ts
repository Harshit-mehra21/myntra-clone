export const requestNotificationPermission =
  async () => {

    if (!("Notification" in window))
      return false;

    const permission =
      await Notification.requestPermission();

    return permission === "granted";
  };

export const sendNotification = (
  title: string,
  body: string
) => {

  if (
    Notification.permission === "granted"
  ) {

    new Notification(title, {
      body,
      icon: "/logo.png",
    });
  }
};