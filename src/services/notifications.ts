import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'

export async function notifierReservation(nomVoiture: string): Promise<void> {
  // Les notifications natives n'existent que dans l'application Android
  if (!Capacitor.isNativePlatform()) return

  try {
    const permission = await LocalNotifications.requestPermissions()
    if (permission.display !== 'granted') return

    await LocalNotifications.schedule({
      notifications: [
        {
          id: Date.now() % 2147483647,
          title: 'Réservation confirmée',
          body: `${nomVoiture} est réservée.`,
        },
      ],
    })
  } catch (e) {
    console.error('Notification impossible', e)
  }
}