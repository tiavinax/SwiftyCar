import { LocalNotifications } from '@capacitor/local-notifications'

// Affiche une notification locale de confirmation (ne s'affiche que sur le téléphone)
export async function notifierReservation(nomVoiture: string): Promise<void> {
  const permission = await LocalNotifications.requestPermissions()
  if (permission.display !== 'granted') return

  await LocalNotifications.schedule({
    notifications: [
      {
        id: Date.now() % 2147483647, // l'id doit être un entier
        title: 'Réservation confirmée',
        body: `Votre réservation pour ${nomVoiture} est confirmée.`,
      },
    ],
  })
}
