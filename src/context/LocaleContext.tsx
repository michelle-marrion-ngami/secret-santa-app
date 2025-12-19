'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { frFR, enUS } from '@mui/material/locale';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { newYearTheme } from '@/theme/theme';

export type Locale = 'fr' | 'en';

interface Translation {
  [key: string]: string | Translation;
}

interface Translations {
  [key: string]: Translation;
}

// Traductions complètes migrées depuis src/messages/*.json
const translations: Record<Locale, Translations> = {
  fr: {
    common: {
      appName: 'Secret Santa',
      loading: 'Chargement...',
      error: 'Une erreur est survenue',
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      add: 'Ajouter',
      back: 'Retour',
      confirm: 'Confirmer',
      send: 'Envoyer',
      close: 'Fermer',
    },
    auth: {
      login: 'Connexion',
      loginTitle: 'Accéder à Secret Santa',
      loginSubtitle: 'Entrez votre email professionnel pour recevoir votre lien d'accès',
      email: 'Email professionnel',
      emailPlaceholder: 'prenom.nom@aglgroup.com',
      sendMagicLink: 'Recevoir mon lien d'accès',
      magicLinkSent: 'Lien envoyé !',
      magicLinkSentDesc: 'Vérifiez votre boîte mail et cliquez sur le lien pour accéder à l'application.',
      checkSpam: 'Pensez à vérifier vos spams si vous ne voyez pas l'email.',
      invalidDomain: 'Seules les adresses @aglgroup.com sont autorisées',
      tokenExpired: 'Ce lien a expiré. Veuillez demander un nouveau lien.',
      tokenInvalid: 'Ce lien n'est pas valide.',
      requestNewLink: 'Demander un nouveau lien',
      logout: 'Déconnexion',
    },
    event: {
      create: 'Créer un événement',
      createTitle: 'Créer votre Secret Santa',
      createSubtitle: 'Organisez un échange de cadeaux mémorable',
      name: 'Nom de l'événement',
      namePlaceholder: 'Ex: Secret Santa DSI 2024',
      description: 'Description (optionnel)',
      descriptionPlaceholder: 'Quelques mots sur cet événement...',
      giftDate: 'Date de remise des cadeaux',
      createButton: 'Créer l'événement',
      yourEvents: 'Vos événements',
      noEvents: 'Vous n'avez pas encore d'événement',
      participants: 'participants',
      drawNotDone: 'Tirage non effectué',
      drawDone: 'Tirage effectué',
    },
    participants: {
      title: 'Participants',
      add: 'Ajouter un participant',
      addTitle: 'Inviter un participant',
      name: 'Nom complet',
      namePlaceholder: 'Jean Dupont',
      email: 'Email',
      emailPlaceholder: 'jean.dupont@aglgroup.com',
      role: 'Rôle',
      roles: {
        SUPER_ADMIN: 'Super Admin',
        ADMIN: 'Admin',
        PARTICIPANT: 'Participant',
      },
      sendInvite: 'Envoyer l'invitation',
      resendInvite: 'Renvoyer l'invitation',
      inviteSent: 'Invitation envoyée',
      remove: 'Retirer',
      removeConfirm: 'Êtes-vous sûr de vouloir retirer ce participant ?',
      empty: 'Aucun participant pour le moment',
      status: {
        pending: 'En attente',
        viewed: 'A consulté',
      },
    },
    exclusions: {
      title: 'Exclusions',
      subtitle: 'Définir qui ne peut pas tirer qui',
      add: 'Ajouter une exclusion',
      cannotDraw: 'ne peut pas tirer',
      empty: 'Aucune exclusion définie',
    },
    draw: {
      title: 'Tirage au sort',
      launch: 'Lancer le tirage',
      launchConfirm: 'Êtes-vous sûr de vouloir lancer le tirage ? Cette action enverra les notifications à tous les participants.',
      inProgress: 'Tirage en cours...',
      completed: 'Tirage effectué !',
      completedAt: 'Effectué le',
      results: 'Résultats du tirage',
      giver: 'Donneur',
      receiver: 'Reçoit',
      status: 'Statut',
      notifyAll: 'Notifier tous les participants',
      error: 'Erreur lors du tirage. Vérifiez qu'il y a assez de participants et que les exclusions permettent un tirage valide.',
    },
    myDraw: {
      title: 'Votre tirage',
      youGiftTo: 'Vous offrez un cadeau à',
      theirWishlist: 'Sa liste de souhaits',
      noWishlist: 'Cette personne n'a pas encore rempli sa liste de souhaits',
      notDrawnYet: 'Le tirage n'a pas encore été effectué',
      waitForDraw: 'Patience ! L'organisateur n'a pas encore lancé le tirage au sort.',
    },
    wishlist: {
      title: 'Ma liste de souhaits',
      subtitle: 'Aidez votre Santa secret à vous gâter',
      addItem: 'Ajouter un souhait',
      itemTitle: 'Titre',
      itemTitlePlaceholder: 'Ex: Un bon livre',
      itemDescription: 'Description (optionnel)',
      itemDescriptionPlaceholder: 'Plus de détails...',
      itemLink: 'Lien (optionnel)',
      itemLinkPlaceholder: 'https://...',
      empty: 'Votre liste est vide. Ajoutez des idées cadeaux !',
      allWishlists: 'Toutes les listes',
      allWishlistsSubtitle: 'Découvrez les souhaits de chacun',
      noItems: 'Pas encore de souhaits',
      you: 'vous',
    },
    admin: {
      participants: 'Participants',
      participantsList: 'Liste des participants',
      addParticipant: 'Ajouter un participant',
      confirmDelete: 'Êtes-vous sûr de vouloir supprimer ce participant ?',
      resendInvite: "Renvoyer l'invitation",
      inviteSent: 'Invitation renvoyée avec succès',
      exclusions: 'Exclusions',
      exclusionsList: 'Liste des exclusions',
      addExclusion: 'Ajouter une exclusion',
      noExclusions: 'Aucune exclusion définie',
      draw: 'Tirage au sort',
      launchDraw: 'Lancer le tirage',
      confirmDraw: "Êtes-vous sûr de vouloir lancer le tirage ? Les participants recevront un email avec leur attribution.",
      drawing: 'Tirage en cours...',
      drawSuccess: 'Tirage effectué avec succès ! Les participants ont reçu leurs attributions par email.',
      drawAlreadyDone: 'Le tirage a déjà été effectué',
      drawAlreadyDoneDesc: 'Les participants ont reçu leurs attributions par email.',
      readyToDraw: 'Prêt à lancer le tirage ?',
      drawInfo: 'Il y a actuellement des participants inscrits.',
      notEnoughParticipants: 'Il faut au moins 3 participants pour effectuer le tirage.',
    },
    email: {
      inviteSubject: '🎅 Vous êtes invité au Secret Santa !',
      magicLinkSubject: '🎅 Votre lien d'accès Secret Santa',
    },
  },
  en: {
    common: {
      appName: 'Secret Santa',
      loading: 'Loading...',
      error: 'An error occurred',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      add: 'Add',
      back: 'Back',
      confirm: 'Confirm',
      send: 'Send',
      close: 'Close',
    },
    auth: {
      login: 'Login',
      loginTitle: 'Access Secret Santa',
      loginSubtitle: 'Enter your work email to receive your access link',
      email: 'Work email',
      emailPlaceholder: 'firstname.lastname@aglgroup.com',
      sendMagicLink: 'Send me my access link',
      magicLinkSent: 'Link sent!',
      magicLinkSentDesc: 'Check your inbox and click the link to access the application.',
      checkSpam: 'Don't forget to check your spam folder if you don't see the email.',
      invalidDomain: 'Only @aglgroup.com addresses are allowed',
      tokenExpired: 'This link has expired. Please request a new link.',
      tokenInvalid: 'This link is not valid.',
      requestNewLink: 'Request a new link',
      logout: 'Logout',
    },
    event: {
      create: 'Create an event',
      createTitle: 'Create your Secret Santa',
      createSubtitle: 'Organize a memorable gift exchange',
      name: 'Event name',
      namePlaceholder: 'E.g.: IT Department Secret Santa 2024',
      description: 'Description (optional)',
      descriptionPlaceholder: 'A few words about this event...',
      giftDate: 'Gift exchange date',
      createButton: 'Create event',
      yourEvents: 'Your events',
      noEvents: 'You don't have any events yet',
      participants: 'participants',
      drawNotDone: 'Draw not done',
      drawDone: 'Draw completed',
    },
    participants: {
      title: 'Participants',
      add: 'Add a participant',
      addTitle: 'Invite a participant',
      name: 'Full name',
      namePlaceholder: 'John Doe',
      email: 'Email',
      emailPlaceholder: 'john.doe@aglgroup.com',
      role: 'Role',
      roles: {
        SUPER_ADMIN: 'Super Admin',
        ADMIN: 'Admin',
        PARTICIPANT: 'Participant',
      },
      sendInvite: 'Send invitation',
      resendInvite: 'Resend invitation',
      inviteSent: 'Invitation sent',
      remove: 'Remove',
      removeConfirm: 'Are you sure you want to remove this participant?',
      empty: 'No participants yet',
      status: {
        pending: 'Pending',
        viewed: 'Viewed',
      },
    },
    exclusions: {
      title: 'Exclusions',
      subtitle: 'Define who cannot draw whom',
      add: 'Add an exclusion',
      cannotDraw: 'cannot draw',
      empty: 'No exclusions defined',
    },
    draw: {
      title: 'Draw',
      launch: 'Launch draw',
      launchConfirm: 'Are you sure you want to launch the draw? This will send notifications to all participants.',
      inProgress: 'Draw in progress...',
      completed: 'Draw completed!',
      completedAt: 'Completed on',
      results: 'Draw results',
      giver: 'Giver',
      receiver: 'Receives',
      status: 'Status',
      notifyAll: 'Notify all participants',
      error: 'Error during draw. Please check that there are enough participants and that exclusions allow a valid draw.',
    },
    myDraw: {
      title: 'Your draw',
      youGiftTo: 'You're giving a gift to',
      theirWishlist: 'Their wishlist',
      noWishlist: 'This person hasn't filled their wishlist yet',
      notDrawnYet: 'The draw hasn't been done yet',
      waitForDraw: 'Hold on! The organizer hasn't launched the draw yet.',
    },
    wishlist: {
      title: 'My wishlist',
      subtitle: 'Help your secret Santa spoil you',
      addItem: 'Add a wish',
      itemTitle: 'Title',
      itemTitlePlaceholder: 'E.g.: A good book',
      itemDescription: 'Description (optional)',
      itemDescriptionPlaceholder: 'More details...',
      itemLink: 'Link (optional)',
      itemLinkPlaceholder: 'https://...',
      empty: 'Your list is empty. Add some gift ideas!',
      allWishlists: 'All wishlists',
      allWishlistsSubtitle: 'Discover everyone's wishes',
      noItems: 'No wishes yet',
      you: 'you',
    },
    admin: {
      participants: 'Participants',
      participantsList: 'Participants list',
      addParticipant: 'Add participant',
      confirmDelete: 'Are you sure you want to delete this participant?',
      resendInvite: 'Resend invitation',
      inviteSent: 'Invitation resent successfully',
      exclusions: 'Exclusions',
      exclusionsList: 'Exclusions list',
      addExclusion: 'Add exclusion',
      noExclusions: 'No exclusions defined',
      draw: 'Draw',
      launchDraw: 'Launch draw',
      confirmDraw: 'Are you sure you want to launch the draw? Participants will receive an email with their assignment.',
      drawing: 'Drawing in progress...',
      drawSuccess: 'Draw completed successfully! Participants received their assignments by email.',
      drawAlreadyDone: 'The draw has already been done',
      drawAlreadyDoneDesc: 'Participants received their assignments by email.',
      readyToDraw: 'Ready to launch the draw?',
      drawInfo: 'There are currently participants registered.',
      notEnoughParticipants: 'At least 3 participants are required to perform the draw.',
    },
    email: {
      inviteSubject: '🎅 You're invited to Secret Santa!',
      magicLinkSubject: '🎅 Your Secret Santa access link',
    },
  },
};

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'fr',
  setLocale: () => {},
  t: (key) => key,
});

/**
 * LocaleProvider - Context provider for internationalization
 *
 * Replaces next-intl with a custom i18n solution integrated with MUI locales
 * - Supports fr/en locales
 * - Integrates with MUI theme localization (frFR, enUS)
 * - Compatible API with next-intl's useTranslations hook
 * - Stores locale preference in cookie for persistence
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr');

  useEffect(() => {
    // Load locale from cookie on mount
    const cookies = document.cookie.split(';');
    const localeCookie = cookies.find((c) => c.trim().startsWith('locale='));
    if (localeCookie) {
      const savedLocale = localeCookie.split('=')[1] as Locale;
      if (savedLocale === 'fr' || savedLocale === 'en') {
        setLocaleState(savedLocale);
      }
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    // Save to cookie
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`; // 1 year
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[locale];

    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }

    return typeof value === 'string' ? value : key;
  };

  // Merge MUI locale with our theme
  const themeWithLocale = createTheme(
    newYearTheme,
    locale === 'fr' ? frFR : enUS
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      <ThemeProvider theme={themeWithLocale}>
        {children}
      </ThemeProvider>
    </LocaleContext.Provider>
  );
}

/**
 * useLocale - Hook to access current locale
 */
export function useLocale() {
  const { locale } = useContext(LocaleContext);
  return locale;
}

/**
 * useSetLocale - Hook to change locale
 */
export function useSetLocale() {
  const { setLocale } = useContext(LocaleContext);
  return setLocale;
}

/**
 * useTranslations - Hook to access translations (compatible with next-intl API)
 *
 * @param namespace - Optional namespace to prepend to all keys
 * @returns Translation function
 *
 * @example
 * const t = useTranslations('auth');
 * t('loginTitle') // Returns: "Accéder à Secret Santa" (fr) or "Access Secret Santa" (en)
 */
export function useTranslations(namespace?: string) {
  const { t } = useContext(LocaleContext);

  if (namespace) {
    return (key: string) => t(`${namespace}.${key}`);
  }

  return t;
}

export { LocaleContext };
export type { LocaleContextType };
