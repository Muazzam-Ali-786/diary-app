export async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    return { supported: false, status: "unsupported" };
  }

  const status = await Notification.requestPermission();
  return { supported: true, status };
}

export async function subscribeToPush() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    return null;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();

    if (subscription) {
      return subscription;
    }

    const vapidKey = "BOnJKP0C5kZ8h0GJwOq4Iul9T8t3q2Yk5L0qZyVjRBFQvux0wMl6SpsbMg4fLQ3RZx1KT0nJ0yKbkR9wM0FQwHU";
    return registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: vapidKey,
    });
  } catch {
    return null;
  }
}
