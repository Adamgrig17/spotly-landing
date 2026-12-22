export type LegalBullet = { label?: string; text: string };

export type LegalSection = {
  title: string;
  intro?: string;
  paragraphs?: string[];
  bullets?: LegalBullet[];
};

export type LegalDoc = {
  langLabel: string;
  back: string;
  badge: string;
  title1: string;
  title2: string;
  updated: string;
  /** Short list at the top of the page: one line per change in this version. */
  changes?: {
    /** The email button opens the page here. */
    anchor: string;
    title: string;
    groups: { title: string; note: string; items: LegalBullet[] }[];
    footnote: string;
    privacyLink: string;
  };
  intro?: string;
  sections: LegalSection[];
  contactTitle: string;
  contactText: string;
};

/** Guideline 1.2 — must appear verbatim in the Greek Terms. */
export const TERMS_EL_CORE =
  'Απαγορευμένο περιεχόμενο και συμπεριφορά. Η Spotly εφαρμόζει πολιτική μηδενικής ανοχής σε προσβλητικό περιεχόμενο και σε καταχρηστική συμπεριφορά χρηστών. Απαγορεύεται η δημοσίευση ή αποστολή περιεχομένου που είναι παράνομο, υβριστικό, απειλητικό, ρατσιστικό, σεξουαλικού περιεχομένου, παρενοχλητικό ή που παραβιάζει δικαιώματα τρίτων. Οι αναφορές εξετάζονται εντός 24 ωρών. Το περιεχόμενο που παραβιάζει τους παρόντες όρους αφαιρείται και οι λογαριασμοί που εμπλέκονται αναστέλλονται ή διαγράφονται οριστικά, χωρίς προειδοποίηση.';

export const termsContent: Record<'el' | 'en', LegalDoc> = {
  el: {
    langLabel: 'Ελληνικά',
    back: 'Επιστροφη στην Αρχικη',
    badge: 'Νομικά Έγγραφα',
    title1: 'Όροι',
    title2: 'Χρήσης',
    updated: 'Τελευταία Ενημέρωση: [ΗΜΕΡΟΜΗΝΙΑ GO-LIVE]',
    changes: {
      anchor: 'ti-allaxe',
      title: 'Τι άλλαξε',
      groups: [
        {
          title: 'Από [ΗΜΕΡΟΜΗΝΙΑ GO-LIVE]',
          note: 'Για νέες κρατήσεις με την ενημερωμένη έκδοση της εφαρμογής.',
          items: [
            { label: 'Όριο στην υπέρβαση', text: 'η χρέωση υπέρβασης έχει ανώτατο όριο για κάθε κράτηση (ενότητα 3).' },
            { label: 'Πιασμένη θέση', text: 'αναφορά με φωτογραφία από την εφαρμογή. Αν εγκριθεί, πλήρης επιστροφή χρημάτων και credits (ενότητα 3).' },
            { label: 'Wallet και κάρτα μαζί', text: 'σε μία πληρωμή, χωρίς εκπτωτικό κωδικό (ενότητα 6).' },
          ],
        },
        {
          title: 'Από [ΗΜΕΡΟΜΗΝΙΑ HOSTS]',
          note: 'Μόνο για κρατήσεις που γίνονται από αυτή την ημερομηνία και μετά, με την ενημερωμένη έκδοση.',
          items: [
            { label: 'Για οδηγούς, αναστολή λογαριασμού', text: 'όταν μια υπέρβαση φτάνει το ανώτατο όριο, την 1η φορά προειδοποίηση, τη 2η αναστολή νέων κρατήσεων για 15 ημέρες, από την 3η και μετά για 1 μήνα. Μετρούν οι τελευταίοι 12 μήνες και τίποτα πριν από αυτή την ημερομηνία (ενότητα 3).' },
            { label: 'Για hosts, μοίρασμα της υπέρβασης', text: 'στις θέσεις 24/7 από 80/20 γίνεται 50/50. Αν αποζημιωθεί ο επόμενος οδηγός, τα πρώτα 10 € πάνε στη Spotly και το υπόλοιπο στον host. Στις θέσεις με ωράριο, 100% στον host. Το μοίρασμα της ίδιας της κράτησης μένει 80/20 (ενότητα 5).' },
            { label: 'Υπέρβαση πάνω από 24 ώρες', text: 'η χρέωση δεν σταματά πλέον στις 24 ώρες, σταματά μόνο στο ανώτατο όριο (ενότητα 3).' },
            { label: 'Εκπτωτικός κωδικός', text: 'δεν συνδυάζεται με wallet, ούτε όταν το wallet καλύπτει όλη την τιμή (ενότητα 6).' },
            { label: 'Αναληθής αναφορά', text: 'η Spotly μπορεί να λάβει και μέτρα για τον λογαριασμό (ενότητα 3).' },
          ],
        },
      ],
      footnote: 'Οι κρατήσεις που υπάρχουν ήδη κρατούν τους προηγούμενους κανόνες. Ενημερώθηκε και η Πολιτική Απορρήτου, για τα δεδομένα που συλλέγουμε στις αναφορές πιασμένης θέσης και στις αναστολές.',
      privacyLink: 'Δες την Πολιτική Απορρήτου',
    },
    sections: [
      {
        title: '1. Η Εταιρεία & Περιγραφή της Υπηρεσίας',
        paragraphs: [
          'Η πλατφόρμα Spotly (parkspotly.gr, mobile εφαρμογή και web εφαρμογή στο app.parkspotly.gr) λειτουργεί από την εταιρεία με νόμιμη επωνυμία «SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ» (Spotly Parking Management L.P.), διακριτικό τίτλο «SPOTLY», ΑΦΜ 803339090, αριθμό ΓΕΜΗ 194898201000 και έδρα επί της οδού Ρίμινι 14, 122 43 Αιγάλεω (εφεξής «Spotly», «η Εταιρεία»).',
          'Το Spotly λειτουργεί με το μοντέλο Master Lease: οι ιδιοκτήτες χώρων στάθμευσης («Hosts») παραχωρούν τους χώρους τους στην Εταιρεία βάσει ιδιωτικού συμφωνητικού μίσθωσης, και η Εταιρεία παρέχει την υπηρεσία στάθμευσης απευθείας στους οδηγούς («Οδηγοί»). Με κάθε κράτηση θέσης Host, η σύμβαση παροχής υπηρεσίας στάθμευσης συνάπτεται αποκλειστικά μεταξύ του Οδηγού και της SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ — όχι απευθείας με τον Host. Η Spotly δεν ενεργεί ως μεσίτης ή αντιπρόσωπος των Hosts.',
          'Οι θέσεις ιδιωτών Hosts διέπονται από το μοντέλο Master Lease της παρούσας ενότητας. Όταν η κράτηση αφορά επαγγελματικό χώρο στάθμευσης τρίτου, ισχύουν επιπλέον οι ενότητες 10 έως 15. Η χρήση μέσω mobile εφαρμογής και μέσω web διέπεται από τους ίδιους όρους (ενότητα 9).',
        ],
      },
      {
        title: '2. Λογαριασμοί Χρηστών',
        paragraphs: [
          'Για τη δημιουργία λογαριασμού και την πραγματοποίηση κράτησης πρέπει να έχετε συμπληρώσει το 18ο έτος της ηλικίας σας· η υπηρεσία συνάπτει σύμβαση παροχής στάθμευσης και περιλαμβάνει πληρωμή.',
          'Η εγγραφή απαιτεί ταυτοποίηση με email ή λογαριασμό Google/Apple, και για τους Οδηγούς την καταχώρηση των στοιχείων του οχήματος (πινακίδα, μάρκα, μοντέλο, χρώμα). Είστε υπεύθυνοι για τη διατήρηση της εμπιστευτικότητας των στοιχείων πρόσβασής σας και για όλες τις δραστηριότητες που πραγματοποιούνται μέσω του λογαριασμού σας.',
        ],
      },
      {
        title: '3. Κρατήσεις, Ακυρώσεις, Υπέρβαση Χρόνου & Πιασμένη Θέση',
        intro: 'Το ανώτατο όριο και η πιασμένη θέση ισχύουν για νέες κρατήσεις σε θέσεις Host που γίνονται από [ΗΜΕΡΟΜΗΝΙΑ GO-LIVE] και μετά με την ενημερωμένη έκδοση της εφαρμογής. Για κρατήσεις που έγιναν νωρίτερα, ή από παλιότερη έκδοση της εφαρμογής, ισχύουν οι προηγούμενοι όροι. Όπου αναφέρεται η [ΗΜΕΡΟΜΗΝΙΑ HOSTS], ο κανόνας ισχύει μόνο για κρατήσεις που γίνονται από τότε και μετά με την ενημερωμένη έκδοση.',
        bullets: [
          { label: 'Δωρεάν ακύρωση', text: 'Για θέσεις Host, μπορείς να ακυρώσεις δωρεάν μια κράτηση μέσα σε 10 λεπτά από τη στιγμή που την έκανες. Επιπλέον, μια προγραμματισμένη κράτηση ακυρώνεται δωρεάν έως 1 ώρα πριν την ώρα έναρξης. Αν ακυρώσεις μέσα στην τελευταία ώρα πριν την έναρξη, χρεώνεται η τιμή της κράτησης. Κατά την κράτηση δεν δεσμεύεται επιπλέον ποσό για υπέρβαση. Μετά την έναρξη, η κράτηση μπορεί να ακυρωθεί δωρεάν μόνο μέσα στα πρώτα 10 λεπτά. Για επαγγελματικούς χώρους ισχύει η ενότητα 10.' },
          { label: 'Πακέτα', text: 'Για πακέτα ημέρας, εβδομάδας ή μήνα, η δωρεάν ακύρωση ισχύει όταν απομένουν πάνω από 48 ώρες πριν την έναρξη και γίνεται πλήρης επιστροφή (100%). Στις 48 ώρες πριν την έναρξη και πιο κοντά, δεν παρέχεται επιστροφή (0%) και χρεώνεται η τιμή της κράτησης. Ισχύει επίσης η δωρεάν ακύρωση μέσα σε 10 λεπτά από τη στιγμή της κράτησης.' },
          { label: 'Πρόωρη αποχώρηση', text: 'Αν ο Οδηγός τερματίσει την κράτηση πριν τη λήξη, χρεώνεται η τιμή της κράτησης. Το διάστημα που δεν χρησιμοποιήθηκε δεν επιστρέφεται.' },
          { label: 'Υπέρβαση χρόνου στάθμευσης', text: 'Μετά τη λήξη της κράτησης ισχύει περιθώριο ανοχής: 10 λεπτά για ωριαίες κρατήσεις, 30 λεπτά για ημερήσιες και 60 λεπτά για εβδομαδιαίες και μηνιαίες. Μετά το περιθώριο, για κάθε μισάωρο που ξεκινά χρεώνεται ποσό ίσο με την ωριαία τιμή της θέσης (δηλαδή διπλάσια ωριαία χρέωση).' },
          { label: 'Ανώτατο όριο', text: 'Η συνολική χρέωση μιας κράτησης (κράτηση, επεκτάσεις και υπέρβαση) δεν ξεπερνά το τριπλάσιο της ημερήσιας τιμής της θέσης ή τα 40 € αν η θέση δεν έχει ημερήσια τιμή. Αν η τιμή της κράτησης είναι ήδη ίση ή μεγαλύτερη από το όριο, η χρέωση υπέρβασης μόνη της δεν ξεπερνά το τριπλάσιο της ημερήσιας τιμής (ή τα 40 € αν η θέση δεν έχει ημερήσια τιμή). Για κρατήσεις που γίνονται πριν από [ΗΜΕΡΟΜΗΝΙΑ HOSTS], η χρέωση υπέρβασης σταματά και όταν συμπληρωθούν 24 ώρες χρεώσιμης υπέρβασης, αν αυτό το ποσό είναι χαμηλότερο. Όλα τα ποσά περιλαμβάνουν ΦΠΑ.' },
          { label: 'Πληρωμή υπέρβασης', text: 'Η χρέωση υπέρβασης γίνεται στην κάρτα της κράτησης ή, αν η κράτηση πληρώθηκε μόνο από το Spotly Wallet, από το wallet. Ποσό που δεν εισπράχθηκε παραμένει οφειλή και, μέχρι να εξοφληθεί, δεν επιτρέπονται νέες κρατήσεις.' },
          { label: 'Επέκταση κράτησης', text: 'Επέκταση κράτησης επιτρέπεται μόνο αν δεν επικαλύπτει την επόμενη κράτηση της ίδιας θέσης (μαζί με το απαραίτητο χρονικό περιθώριο μεταξύ κρατήσεων).' },
          { label: 'Προειδοποίηση και αναστολή', text: 'Ισχύει μόνο για κρατήσεις που γίνονται από [ΗΜΕΡΟΜΗΝΙΑ HOSTS] και μετά· υπερβάσεις προηγούμενων κρατήσεων δεν μετρούν. Όταν μια κράτηση φτάνει το ανώτατο όριο και η υπέρβαση αντιστοιχεί τουλάχιστον σε μία ημερήσια τιμή (ή 10 € αν δεν υπάρχει ημερήσια τιμή): την 1η φορά ο οδηγός λαμβάνει προειδοποίηση, τη 2η φορά ο λογαριασμός του αναστέλλεται για νέες κρατήσεις για 15 ημέρες και από την 3η φορά και μετά για 1 μήνα. Μετρούν μόνο τα περιστατικά των τελευταίων 12 μηνών. Η Spotly μπορεί να ακυρώσει περιστατικό που καταγράφηκε εκ παραδρομής.' },
          { label: 'Πιασμένη θέση', text: 'Αν κατά την έναρξη της κράτησής σου η θέση είναι κατειλημμένη, μπορείς να το δηλώσεις μέσα από την εφαρμογή, μέσα στα πρώτα 60 λεπτά της κράτησης, με φωτογραφία που τραβάς εκείνη τη στιγμή. Η αναφορά ελέγχεται αυτόματα (ανάλυση της φωτογραφίας, ανάγνωση πινακίδας, τοποθεσία της συσκευής σου, καταγραφές ανοίγματος πόρτας) και, όπου χρειάζεται, από την ομάδα της Spotly.' },
          { label: 'Εγκεκριμένη αναφορά', text: 'Αν η αναφορά εγκριθεί, η κράτηση ακυρώνεται, λαμβάνεις πίσω όλο το ποσό που πλήρωσες στον τρόπο πληρωμής από τον οποίο πληρώθηκε και επιπλέον credits ίσα με το διπλάσιο του ποσού που πλήρωσες.' },
          { label: 'Αναληθής αναφορά', text: 'Αν αποδειχθεί ότι η αναφορά ήταν αναληθής ή ότι χρησιμοποίησες τελικά τη θέση, τα credits αφαιρούνται και η κράτηση χρεώνεται κανονικά. Για κρατήσεις που γίνονται από [ΗΜΕΡΟΜΗΝΙΑ HOSTS] και μετά, η Spotly μπορεί επίσης να λάβει μέτρα για τον λογαριασμό σου.' },
        ],
      },
      {
        title: '4. Υποχρεώσεις Οδηγών (Drivers)',
        bullets: [
          { label: 'Ακρίβεια Χρόνου', text: 'Ο Οδηγός υποχρεούται να αποχωρήσει από τον χώρο στάθμευσης στη λήξη του χρόνου κράτησης, διαφορετικά επιβάλλονται οι χρεώσεις καθυστέρησης της ενότητας 3.' },
          { label: 'Χρήση Χώρου', text: 'Ο χώρος πρέπει να χρησιμοποιείται αποκλειστικά για στάθμευση του δηλωθέντος οχήματος. Απαγορεύεται η αποθήκευση αντικειμένων, η διαμονή ή η εκτέλεση εργασιών.' },
          { label: 'Ασφάλιση & Ευθύνη Ζημιών', text: 'Το όχημα του Οδηγού πρέπει να διαθέτει ενεργό ασφαλιστήριο συμβόλαιο. Ο Οδηγός φέρει την αποκλειστική ευθύνη για οποιαδήποτε ζημιά προκαλέσει στον χώρο στάθμευσης, στον μηχανισμό της γκαραζόπορτας ή σε τρίτα οχήματα.' },
        ],
      },
      {
        title: '5. Υποχρεώσεις Ιδιοκτητών (Hosts)',
        bullets: [
          { label: 'Νόμιμο Δικαίωμα & Master Lease', text: 'Ο Host δηλώνει υπεύθυνα ότι έχει το νόμιμο δικαίωμα παραχώρησης του χώρου και συνάπτει με την Εταιρεία ιδιωτικό συμφωνητικό μίσθωσης (Master Lease), το οποίο υποβάλλεται στη Δήλωση Πληροφοριακών Στοιχείων Μίσθωσης της ΑΑΔΕ (myAADE/TAXISnet) πριν την ενεργοποίηση της θέσης.' },
          { label: 'Μίσθωμα', text: 'Το μίσθωμα του Host ανέρχεται στο 80% της καθαρής (προ ΦΠΑ) αξίας των εισπράξεων από την εκμετάλλευση της θέσης και εκκαθαρίζεται μηνιαίως στον δηλωμένο τραπεζικό λογαριασμό (IBAN) του.' },
          { label: 'Εξοπλισμός (Smart Entry)', text: 'Ο Host είναι υπεύθυνος για την παροχή ρεύματος και σύνδεσης Wi-Fi στον μηχανισμό απομακρυσμένου ανοίγματος του Spotly, όπου αυτός έχει εγκατασταθεί.' },
          { label: 'Διαθεσιμότητα & Πρόσβαση', text: 'Ο χώρος πρέπει να είναι καθαρός, ασφαλής και προσβάσιμος. Κατά τη διάρκεια ενεργής κράτησης, ο Host δεν πρέπει να εμποδίζει την πρόσβαση του Οδηγού.' },
          { label: 'Μοίρασμα της υπέρβασης', text: 'Για κρατήσεις που γίνονται πριν από [ΗΜΕΡΟΜΗΝΙΑ HOSTS], η υπέρβαση μοιράζεται όπως το μίσθωμα: 80% του καθαρού ποσού στον host και 20% στη Spotly. Για κρατήσεις που γίνονται από [ΗΜΕΡΟΜΗΝΙΑ HOSTS] και μετά, ισχύουν τα εξής. Οι χρεώσεις υπέρβασης δεν περιλαμβάνονται στο μίσθωμα του 80%. Σε θέσεις διαθέσιμες όλο το 24ωρο, το καθαρό ποσό της υπέρβασης (μετά την αφαίρεση του ΦΠΑ) μοιράζεται εξίσου μεταξύ Spotly και host. Αν όμως ο επόμενος οδηγός βρει τη θέση πιασμένη και αποζημιωθεί μετά από εγκεκριμένη αναφορά, τα πρώτα 10 € της υπέρβασης (με ΦΠΑ) τα κρατά η Spotly και το υπόλοιπο, μετά την αφαίρεση του ΦΠΑ, αποδίδεται στον host. Σε θέσεις με ωράριο, όλο το καθαρό ποσό της υπέρβασης αποδίδεται στον host. Τα ποσά αποδίδονται αφού εισπραχθούν από τον οδηγό. Σε θέσεις 24/7 το μερίδιο του host εμφανίζεται ως «σε εκκαθάριση» μέχρι να κλείσει το περιθώριο αναφοράς του επόμενου οδηγού ή να αποφασιστεί η αναφορά του.' },
          { label: 'Πιασμένη θέση', text: 'Αν ο επόμενος οδηγός βρει τη θέση πιασμένη και η αναφορά του εγκριθεί, η κράτησή του ακυρώνεται και ο host δεν λαμβάνει μίσθωμα για αυτήν. Ο host μπορεί να ερωτηθεί μέσα από την εφαρμογή αν η θέση ήταν όντως πιασμένη.' },
          { label: 'Ειδοποίηση ορίου', text: 'Ο host ενημερώνεται με email όταν ένας οδηγός φτάσει το ανώτατο όριο χρέωσης, μαζί με το μερίδιό του από την υπέρβαση ή, σε θέσεις 24/7, με την ένδειξη «σε εκκαθάριση» μέχρι να οριστικοποιηθεί.' },
        ],
      },
      {
        title: '6. Πληρωμές',
        paragraphs: [
          'Όλες οι πληρωμές διεκπεραιώνονται ηλεκτρονικά μέσω πιστοποιημένου παρόχου πληρωμών (Stripe) και εισπράττονται από την Εταιρεία, η οποία είναι ο πάροχος της υπηρεσίας στάθμευσης. Το τελικό ποσό που εμφανίζεται πριν την επιβεβαίωση της κράτησης περιλαμβάνει ΦΠΑ 24%, και το σχετικό φορολογικό παραστατικό εκδίδεται στο όνομα του Οδηγού. Η Spotly δεν αποθηκεύει στοιχεία καρτών· αυτά επεξεργάζονται αποκλειστικά από τη Stripe.',
        ],
        bullets: [
          { label: 'Wallet και credits', text: 'Τα credits του Spotly Wallet χρησιμοποιούνται μόνο για κρατήσεις στη Spotly. Δεν εξαργυρώνονται σε μετρητά και δεν μεταβιβάζονται.' },
          { label: 'Πληρωμή με wallet και κάρτα', text: 'Όταν το υπόλοιπο του wallet δεν καλύπτει όλη την τιμή, χρησιμοποιείται πρώτα το wallet και το υπόλοιπο χρεώνεται στην κάρτα. Τυχόν υπέρβαση χρεώνεται πάντα στην κάρτα. Σε ακύρωση, κάθε μέρος επιστρέφεται από εκεί που πληρώθηκε.' },
          { label: 'Wallet και εκπτωτικός κωδικός', text: 'Η πληρωμή με wallet και κάρτα μαζί δεν συνδυάζεται με εκπτωτικό κωδικό. Για κρατήσεις που γίνονται από [ΗΜΕΡΟΜΗΝΙΑ HOSTS] και μετά, το wallet δεν συνδυάζεται με εκπτωτικό κωδικό ούτε όταν καλύπτει όλη την τιμή.' },
        ],
      },
      {
        title: '7. Περιορισμός Ευθύνης',
        paragraphs: [
          'Το Spotly δεν φέρει ευθύνη για κλοπές, φθορές, ατυχήματα ή τραυματισμούς που μπορεί να προκύψουν εντός του χώρου στάθμευσης. Η στάθμευση γίνεται με αποκλειστική ευθύνη του Οδηγού (Park at your own risk). Η Spotly δεν ελέγχει εξαντλητικά τίτλους ιδιοκτησίας των χώρων· την ευθύνη νομιμότητας φέρει ο εκάστοτε Host.',
        ],
      },
      {
        title: '8. Απαγορευμένο περιεχόμενο και συμπεριφορά',
        paragraphs: [
          TERMS_EL_CORE,
          'Οι κανόνες αυτοί ισχύουν για κάθε περιεχόμενο που δημιουργούν οι χρήστες στην Πλατφόρμα, ιδίως μηνύματα στο chat μεταξύ Οδηγών και Hosts, κείμενα και φωτογραφίες καταχωρίσεων θέσεων στάθμευσης, καθώς και στοιχεία προφίλ. Απαγορεύεται επίσης η πλαστοπροσωπία άλλου προσώπου ή φορέα και η αποστολή ανεπιθύμητων μηνυμάτων (spam).',
          'Κάθε χρήστης μπορεί να αναφέρει περιεχόμενο ή άλλον χρήστη μέσα από την εφαρμογή. Μπορείτε επίσης να αποκλείσετε άλλον χρήστη, ώστε να μην επικοινωνεί μαζί σας μέσω chat και να μην εμφανίζεται στις λίστες της Πλατφόρμας.',
        ],
      },
      {
        title: '9. Χρήση μέσω εφαρμογής και μέσω web',
        paragraphs: [
          'Η υπηρεσία παρέχεται μέσω της mobile εφαρμογής Spotly και μέσω της web εφαρμογής στο app.parkspotly.gr. Οι παρόντες Όροι Χρήσης ισχύουν εξίσου και στα δύο κανάλια. Η επιλογή καναλιού δεν δημιουργεί διαφορετική σύμβαση ούτε διαφορετικά δικαιώματα, εκτός αν συγκεκριμένη ενότητα αναφέρει ρητά διαφορά, για παράδειγμα στις τιμές.',
        ],
      },
      {
        title: '10. Επαγγελματικοί χώροι στάθμευσης τρίτων',
        paragraphs: [
          'Εκτός από τις θέσεις ιδιωτών Hosts της ενότητας 1, η Πλατφόρμα μπορεί να εμφανίζει επαγγελματικούς χώρους στάθμευσης (γκαράζ) που ανήκουν ή λειτουργούν από τρίτους («Φορείς»).',
        ],
        bullets: [
          { label: 'Ρόλος της Spotly', text: 'Στις κρατήσεις αυτές η Spotly ενεργεί ως διαμεσολαβητής μεταξύ του Οδηγού και του Φορέα. Η Spotly δεν εκμεταλλεύεται η ίδια το γκαράζ και δεν αναλαμβάνει τη φύλαξη του οχήματος, την υπηρεσία παρκαδόρου ή την κατοχή των κλειδιών.' },
          { label: 'Ευθύνη του Φορέα', text: 'Ο Φορέας είναι υπεύθυνος για τη λειτουργία του χώρου και, όπου οι υπηρεσίες αυτές προσφέρονται, για τη φύλαξη του οχήματος, την υπηρεσία παρκαδόρου και τη διαχείριση των κλειδιών.' },
          { label: 'Αναφορά ζημιάς', text: 'Ο χρήστης ελέγχει το όχημα κατά την παραλαβή. Αν διαπιστώσει ζημιά, την αναφέρει πριν αποχωρήσει στον παρκαδόρο του χώρου και γραπτώς μέσω της εφαρμογής (Αναφορά/Βοήθεια), με φωτογραφίες, εντός 24 ωρών από την παραλαβή. Η Spotly διαβιβάζει την αναφορά στον Φορέα και διευκολύνει την επικοινωνία. Η αποκατάσταση γίνεται από τον Φορέα και την ασφάλισή του.' },
          { label: 'Όρια ευθύνης', text: 'Η Spotly ενεργεί ως διαμεσολαβητής και δεν αναλαμβάνει τη φύλαξη του οχήματος. Την ευθύνη για τη φύλαξη, τον παρκαδόρο και τα κλειδιά φέρει ο Φορέας, σύμφωνα με τον νόμο και την ασφάλισή του. Η ευθύνη της Spotly περιορίζεται στο ποσό της χρέωσης υπηρεσίας της συγκεκριμένης κράτησης, εκτός από περιπτώσεις δόλου ή βαριάς αμέλειας, όπου ο περιορισμός δεν ισχύει κατά τον νόμο.' },
          { label: 'Κανόνες του χώρου', text: 'Κάθε χώρος μπορεί να εφαρμόζει δικούς του κανόνες λειτουργίας. Ο Οδηγός οφείλει να τους τηρεί. Οι κανόνες που γνωστοποιούνται για τον συγκεκριμένο χώρο κατά την κράτηση αποτελούν μέρος της κράτησης.' },
          { label: 'Ακύρωση', text: 'Η κράτηση σε επαγγελματικό χώρο μπορεί να ακυρωθεί δωρεάν μέχρι την παραλαβή του οχήματος από τον Φορέα (check-in), και η δέσμευση στην κάρτα αποδεσμεύεται. Αν ο χρήστης δεν εμφανιστεί εντός 1 ώρας από την έναρξη, η κράτηση ακυρώνεται αυτόματα χωρίς χρέωση. Μετά την παραλαβή του οχήματος χρεώνεται ο πραγματικός χρόνος στάθμευσης.' },
        ],
      },
      {
        title: '11. Κατηγορία οχήματος',
        paragraphs: [
          'Κατά την κράτηση δηλώνετε την κατηγορία του οχήματος. Οι κατηγορίες είναι: Μηχανή, Μικρό, Μεσαίο, Μεγάλο/SUV και Van.',
          'Η τιμή της κράτησης εξαρτάται από την κατηγορία που δηλώνετε. Αν η δήλωση είναι ανακριβής, ο Φορέας μπορεί να αρνηθεί την είσοδο του οχήματος ή να ζητηθεί η διαφορά της τιμής που αντιστοιχεί στην πραγματική κατηγορία.',
        ],
      },
      {
        title: '12. Δέσμευση ποσού για στάθμευση χωρίς προκαθορισμένη λήξη',
        paragraphs: [
          'Σε θέση Host, για κράτηση έως 120 ώρες, δεσμεύεται μόνο η τιμή της κράτησης. Για μεγαλύτερη διάρκεια η τιμή εισπράττεται κατά την κράτηση. Η υπέρβαση δεν δεσμεύεται κατά την κράτηση και χρεώνεται όπως ορίζει η ενότητα 3. Σε επαγγελματικούς χώρους δεσμεύεται έως η τιμή 24 ωρών του χώρου για την κατηγορία του οχήματος, συν τη χρέωση υπηρεσίας. Το ακριβές ποσό εμφανίζεται πριν την πληρωμή. Χρεώνεται μόνο ο πραγματικός χρόνος και το υπόλοιπο αποδεσμεύεται. Ο χρόνος αποδέσμευσης εξαρτάται από την τράπεζα που εξέδωσε την κάρτα και δεν τον ορίζει η Spotly.',
          'Η διεκπεραίωση της πληρωμής γίνεται μέσω του παρόχου της ενότητας 6.',
        ],
      },
      {
        title: '13. Τιμές',
        paragraphs: [
          'Για κράτηση σε επαγγελματικό χώρο της ενότητας 10, το ποσό που εμφανίζεται πριν την πληρωμή περιλαμβάνει την τιμή του Φορέα και τη χρέωση υπηρεσίας της Spotly.',
          'Οι τιμές μπορεί να διαφέρουν ανάμεσα στην εφαρμογή και στο web (app.parkspotly.gr) και ενδέχεται να ισχύουν προσφορές. Ισχύει η τιμή που εμφανίζεται πριν την πληρωμή της συγκεκριμένης κράτησης. Η ενότητα 6 εξακολουθεί να ρυθμίζει τον τρόπο πληρωμής.',
        ],
      },
      {
        title: '14. Διαθεσιμότητα',
        paragraphs: [
          'Η διαθεσιμότητα που εμφανίζεται στην Πλατφόρμα είναι ενδεικτική. Αν ο χώρος είναι πλήρης, η κράτηση δεν ολοκληρώνεται και δεν γίνεται χρέωση.',
        ],
      },
      {
        title: '15. Ωράριο χώρου',
        paragraphs: [
          'Κάθε επαγγελματικός χώρος έχει ωράριο λειτουργίας, το οποίο εμφανίζεται στην Πλατφόρμα. Ο Οδηγός οφείλει να παραλάβει το όχημά του πριν το κλείσιμο του χώρου.',
          'Ο χρήστης ειδοποιείται περίπου 30 λεπτά πριν το κλείσιμο του χώρου. Αν το όχημα παραμείνει μετά το κλείσιμο, η παραλαβή γίνεται στο επόμενο ωράριο λειτουργίας και η χρέωση συνεχίζεται με βάση τον πραγματικό χρόνο, με ανώτατο ποσό ανά 24ωρο. Ποσό που υπερβαίνει τη δέσμευση χρεώνεται στην αποθηκευμένη κάρτα. Μετά από 48 ώρες η στάθμευση κλείνει αυτόματα και χρεώνεται ο χρόνος έως τότε.',
        ],
      },
    ],
    contactTitle: '16. Επικοινωνία',
    contactText: 'Αν έχετε απορίες σχετικά με τους Όρους Χρήσης, παρακαλούμε επικοινωνήστε μαζί μας στο',
  },
  en: {
    langLabel: 'English',
    back: 'Back to Home',
    badge: 'Legal Documents',
    title1: 'Terms of',
    title2: 'Use',
    updated: 'Last Updated: [GO-LIVE DATE]',
    changes: {
      anchor: 'what-changed',
      title: 'What changed',
      groups: [
        {
          title: 'From [GO-LIVE DATE]',
          note: 'For new bookings made with the updated version of the app.',
          items: [
            { label: 'Overstay limit', text: 'the overstay charge has a maximum for each booking (section 3).' },
            { label: 'Occupied spot', text: 'report it with a photo in the app. If approved, you get a full refund and credits (section 3).' },
            { label: 'Wallet and card together', text: 'in one payment, without a promo code (section 6).' },
          ],
        },
        {
          title: 'From [HOST DATE]',
          note: 'Only for bookings made from this date on, with the updated version.',
          items: [
            { label: 'For drivers, account suspension', text: 'when an overstay reaches the maximum charge: a warning the 1st time, a suspension of new bookings for 15 days the 2nd time, and for 1 month from the 3rd time on. Only the last 12 months count, and nothing before this date (section 3).' },
            { label: 'For hosts, overstay split', text: 'on 24/7 spots it changes from 80/20 to 50/50. If the next driver is compensated, the first €10 goes to Spotly and the rest to the host. On spots with set hours, 100% goes to the host. The split of the booking itself stays 80/20 (section 5).' },
            { label: 'Overstays longer than 24 hours', text: 'the charge no longer stops after 24 hours; it stops only at the maximum (section 3).' },
            { label: 'Promo codes', text: 'cannot be combined with the wallet, even when the wallet covers the full price (section 6).' },
            { label: 'False report', text: 'Spotly may also take action on the account (section 3).' },
          ],
        },
      ],
      footnote: 'Existing bookings keep the previous rules. The Privacy Policy was also updated, for the data we collect in occupied spot reports and suspensions.',
      privacyLink: 'Read the Privacy Policy',
    },
    sections: [
      {
        title: '1. The Company & Service Description',
        paragraphs: [
          'The Spotly platform (parkspotly.gr, the mobile app, and the web app at app.parkspotly.gr) is operated by the company with the registered name «SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ» (Spotly Parking Management L.P.), trade name «SPOTLY», VAT No. EL803339090, General Commercial Registry (ΓΕΜΗ) No. 194898201000, with its registered seat at Rimini 14, 122 43 Egaleo, Greece (hereinafter “Spotly”, “the Company”).',
          'Spotly operates under a Master Lease model: parking space owners (“Hosts”) lease their spaces to the Company under a private lease agreement, and the Company provides the parking service directly to drivers (“Drivers”). For every Host-spot booking, the parking service contract is formed exclusively between the Driver and SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ — not directly with the Host. Spotly does not act as a broker or agent of the Hosts.',
          'Private Host spots are governed by the Master Lease model in this section. When a booking is for a third-party professional parking facility, sections 10 to 15 also apply. Use through the mobile app and through the web is governed by the same terms (section 9).',
        ],
      },
      {
        title: '2. User Accounts',
        paragraphs: [
          'You must be at least 18 years old to create an account and make a booking: the service forms a parking contract and involves payment.',
          'Registration requires verification via email or a Google/Apple account, and for Drivers the registration of vehicle details (license plate, make, model, color). You are responsible for maintaining the confidentiality of your credentials and for all activity carried out through your account.',
        ],
      },
      {
        title: '3. Bookings, Cancellations, Overstay & Occupied Spots',
        intro: 'The maximum charge and the occupied spot rules apply to new bookings of Host spots made from [GO-LIVE DATE] on with the updated version of the app. For bookings made earlier, or with an older version of the app, the previous terms apply. Where [HOST DATE] is mentioned, the rule applies only to bookings made from then on with the updated version.',
        bullets: [
          { label: 'Free cancellation', text: 'For Host spots, you can cancel a booking free of charge within 10 minutes of making it. In addition, a scheduled booking can be cancelled free of charge up to 1 hour before the start time. If you cancel within the last hour before the start, the booking price is charged. No extra amount is authorized at booking for overtime. After the start time, the booking can be cancelled free of charge only within the first 10 minutes. Section 10 applies to professional facilities.' },
          { label: 'Packages', text: 'For day, week, or month packages, free cancellation applies when more than 48 hours remain before the start time, and the refund is full (100%). At 48 hours before the start and closer, there is no refund (0%) and the booking price is charged. Free cancellation within 10 minutes of making the booking also applies.' },
          { label: 'Early departure', text: 'If the Driver ends the booking before the booked time ends, the booking price is charged. Unused time is not refunded.' },
          { label: 'Overstay', text: 'After the booking ends there is a grace period: 10 minutes for hourly bookings, 30 minutes for day bookings, and 60 minutes for week and month bookings. After the grace period, each half hour that starts is charged at an amount equal to the spot’s hourly price (that is, twice the hourly rate).' },
          { label: 'Maximum charge', text: 'The total charge for a booking (the booking, extensions, and overstay) does not exceed three times the spot’s day price, or €40 if the spot has no day price. If the booking price is already equal to or higher than this limit, the overstay charge on its own does not exceed three times the day price (or €40 if the spot has no day price). For bookings made before [HOST DATE], the overstay charge also stops after 24 hours of charged overstay, if that amount is lower. All amounts include VAT.' },
          { label: 'Paying for overstay', text: 'Overstay is charged to the card used for the booking or, if the booking was paid only from the Spotly Wallet, to the wallet. Any amount not collected remains owed, and no new bookings can be made until it is paid.' },
          { label: 'Extending a booking', text: 'A booking can be extended only if the extension does not overlap the next booking of the same spot (including the required gap between bookings).' },
          { label: 'Warning and suspension', text: 'This applies only to bookings made from [HOST DATE] on; overstays of earlier bookings do not count. When a booking reaches the maximum charge and the overstay amounts to at least one day price (or €10 if there is no day price): the first time, the driver receives a warning; the second time, their account is suspended from new bookings for 15 days; and from the third time on, for 1 month. Only incidents in the last 12 months count. Spotly may cancel an incident that was recorded in error.' },
          { label: 'Occupied spot', text: 'If the spot is occupied when your booking starts, you can report it in the app within the first 60 minutes of the booking, with a photo you take at that moment. The report is checked automatically (photo analysis, license plate reading, your device’s location, and door-opening records) and, where needed, by the Spotly team.' },
          { label: 'Approved report', text: 'If the report is approved, the booking is cancelled, the full amount you paid is refunded to the payment method it was paid with, and you also receive credits equal to twice the amount you paid.' },
          { label: 'False report', text: 'If it turns out that the report was false or that you did use the spot after all, the credits are removed and the booking is charged as normal. For bookings made from [HOST DATE] on, Spotly may also take action on your account.' },
        ],
      },
      {
        title: '4. Driver Obligations',
        bullets: [
          { label: 'Punctuality', text: 'The Driver must vacate the parking space by the end of the booked time; otherwise, the overstay charges of section 3 apply.' },
          { label: 'Use of the Space', text: 'The space must be used exclusively for parking the declared vehicle. Storing items, residing, or carrying out works is prohibited.' },
          { label: 'Insurance & Liability', text: "The Driver's vehicle must carry an active insurance policy. The Driver bears sole responsibility for any damage caused to the parking space, the garage door mechanism, or third-party vehicles." },
        ],
      },
      {
        title: '5. Host Obligations',
        bullets: [
          { label: 'Legal Right & Master Lease', text: "The Host warrants that they have the legal right to grant use of the space and enters into a private lease agreement (Master Lease) with the Company, which is submitted to the Greek tax authority's lease declaration system (myAADE/TAXISnet) before the spot is activated." },
          { label: 'Rent', text: "The Host's rent amounts to 80% of the net (pre-VAT) value of the proceeds from the exploitation of the spot and is settled monthly to their declared bank account (IBAN)." },
          { label: 'Equipment (Smart Entry)', text: "The Host is responsible for providing power and Wi-Fi connectivity to Spotly's remote-opening device, where installed." },
          { label: 'Availability & Access', text: 'The space must be clean, safe, and accessible. During an active booking, the Host must not obstruct the Driver\'s access.' },
          { label: 'Overstay split', text: 'For bookings made before [HOST DATE], overstay is split like the rent: 80% of the net amount to the Host and 20% to Spotly. For bookings made from [HOST DATE] on, the following applies. Overstay charges are not part of the 80% rent. On spots available around the clock, the net overstay amount (after VAT) is split equally between Spotly and the Host. If, however, the next driver finds the spot occupied and is compensated after an approved report, Spotly keeps the first €10 of the overstay (including VAT) and the rest, after VAT is deducted, goes to the Host. On spots with set hours, the whole net overstay amount goes to the Host. These amounts are paid out once they have been collected from the driver. On 24/7 spots, the Host’s share shows as “being settled” until the next driver’s reporting window closes or their report is decided.' },
          { label: 'Occupied spot', text: 'If the next driver finds the spot occupied and their report is approved, their booking is cancelled and the Host receives no rent for it. The Host may be asked in the app whether the spot was in fact occupied.' },
          { label: 'Maximum charge notice', text: 'The Host is notified by email when a driver reaches the maximum charge, together with the Host’s share of the overstay or, on 24/7 spots, a “being settled” note until it is final.' },
        ],
      },
      {
        title: '6. Payments',
        paragraphs: [
          "All payments are processed electronically through a certified payment provider (Stripe) and are collected by the Company, which is the provider of the parking service. The final amount shown before booking confirmation includes 24% VAT, and the corresponding tax document is issued in the Driver's name. Spotly does not store card details; these are processed exclusively by Stripe.",
        ],
        bullets: [
          { label: 'Wallet and credits', text: 'Spotly Wallet credits can be used only for bookings on Spotly. They cannot be exchanged for cash and cannot be transferred.' },
          { label: 'Paying with wallet and card', text: 'When your wallet balance does not cover the full price, the wallet is used first and the rest is charged to your card. Any overstay is always charged to the card. If the booking is cancelled, each part is refunded to where it was paid from.' },
          { label: 'Wallet and promo codes', text: 'Paying with wallet and card together cannot be combined with a promo code. For bookings made from [HOST DATE] on, the wallet cannot be combined with a promo code even when it covers the full price.' },
        ],
      },
      {
        title: '7. Limitation of Liability',
        paragraphs: [
          "Spotly is not liable for theft, damage, accidents, or injuries that may occur within the parking space. Parking is at the Driver's own risk. Spotly does not exhaustively verify property titles of the spaces; responsibility for legality lies with the respective Host.",
        ],
      },
      {
        title: '8. Prohibited Content and Conduct',
        paragraphs: [
          'Prohibited content and conduct. Spotly operates a zero-tolerance policy toward objectionable content and abusive users. You must not publish or send content that is illegal, abusive, threatening, racist, sexually explicit, harassing, or that infringes third-party rights. Reports are reviewed within 24 hours. Content that breaches these Terms is removed, and accounts involved are suspended or permanently deleted, without prior notice.',
          'These rules apply to all user-generated content on the Platform, including chat messages between Drivers and Hosts, listing text and photos, and profile information. Impersonating another person or entity, and sending unsolicited messages (spam), are also prohibited.',
          'Any user may report content or another user from inside the app. You may also block another user so that they cannot message you in chat and no longer appear to you on the Platform.',
        ],
      },
      {
        title: '9. Use via the app and the web',
        paragraphs: [
          'The service is provided through the Spotly mobile app and through the web app at app.parkspotly.gr. These Terms of Use apply equally to both channels. Choosing a channel does not create a different contract or different rights, unless a specific section expressly states a difference, for example on prices.',
        ],
      },
      {
        title: '10. Third-party professional parking facilities',
        paragraphs: [
          'In addition to private Host spots under section 1, the Platform may show professional parking facilities (garages) owned or operated by third parties (“Operators”).',
        ],
        bullets: [
          { label: 'Spotly’s role', text: 'For these bookings Spotly acts as an intermediary between the Driver and the Operator. Spotly does not itself operate the garage and does not undertake custody of the vehicle, the valet service, or possession of the keys.' },
          { label: 'Operator’s responsibility', text: 'The Operator is responsible for running the facility and, where those services are offered, for custody of the vehicle, the valet service, and handling of the keys.' },
          { label: 'Damage report', text: 'The user checks the vehicle when collecting it. If they find damage, they report it to the facility’s valet before leaving, and in writing through the app (Report/Help), with photographs, within 24 hours of collection. Spotly forwards the report to the Operator and helps the parties communicate. Repairs are carried out by the Operator and the Operator’s insurer.' },
          { label: 'Liability limits', text: 'Spotly acts as an intermediary and does not take custody of the vehicle. The Operator is responsible for custody, the valet, and the keys, under the law and the Operator’s insurance. Spotly’s liability is limited to the service fee for that booking, except in cases of wilful misconduct or gross negligence, where the law does not allow that limit.' },
          { label: 'Facility rules', text: 'Each facility may apply its own operating rules. The Driver must follow them. The rules communicated for that facility at the time of booking form part of the booking.' },
          { label: 'Cancellation', text: 'A booking at a professional facility may be cancelled free of charge until the Operator takes the vehicle (check-in), and the card authorization is released. If the user does not arrive within 1 hour of the start time, the booking is cancelled automatically with no charge. After the vehicle is taken, the charge is for the actual parking time.' },
        ],
      },
      {
        title: '11. Vehicle category',
        paragraphs: [
          'When you book, you declare the vehicle category. The categories are: Motorcycle, Small, Medium, Large/SUV, and Van.',
          'The booking price depends on the category you declare. If the declaration is inaccurate, the Operator may refuse entry of the vehicle, or the price difference for the actual category may be requested.',
        ],
      },
      {
        title: '12. Card hold for parking without a set end time',
        paragraphs: [
          'For a Host spot, a booking of up to 120 hours authorizes only the booking price. A longer booking is charged at the time of booking. Overtime is not authorized at booking and is charged as section 3 describes. For professional facilities, the authorization is up to the facility’s 24-hour price for the vehicle category, plus the service fee. The exact amount is shown before payment. Only the actual time is charged, and the remainder is released. How long the release takes depends on the bank that issued the card, and Spotly does not set that time.',
          'Payment is processed through the provider in section 6.',
        ],
      },
      {
        title: '13. Prices',
        paragraphs: [
          'For a booking at a professional facility under section 10, the amount shown before payment includes the Operator’s price and the Spotly service fee.',
          'Prices may differ between the app and the web (app.parkspotly.gr), and offers may apply. The price shown before payment of that booking is the price that applies. Section 6 continues to govern how payment is processed.',
        ],
      },
      {
        title: '14. Availability',
        paragraphs: [
          'Availability shown on the Platform is indicative. If the facility is full, the booking is not completed and no charge is made.',
        ],
      },
      {
        title: '15. Facility hours',
        paragraphs: [
          'Each professional facility has opening hours, which are shown on the Platform. The Driver must collect the vehicle before the facility closes.',
          'The user is notified about 30 minutes before the facility closes. If the vehicle remains after closing, it is collected during the next opening hours, and charging continues based on the actual time, subject to a maximum amount per 24 hours. Any amount above the authorization is charged to the saved card. After 48 hours, parking closes automatically and the time up to then is charged.',
        ],
      },
    ],
    contactTitle: '16. Contact',
    contactText: 'If you have any questions about these Terms of Use, please contact us at',
  },
};
