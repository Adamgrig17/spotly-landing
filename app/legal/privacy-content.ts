import { fillTermsDates } from '@/lib/termsDates';
import type { LegalDoc } from './terms-content';

export const privacyContent: Record<'el' | 'en', LegalDoc> = fillTermsDates({
  el: {
    langLabel: 'Ελληνικά',
    back: 'Επιστροφη στην Αρχικη',
    badge: 'Προστασία Δεδομένων (GDPR)',
    title1: 'Πολιτική',
    title2: 'Απορρήτου',
    updated: 'Τελευταία Ενημέρωση: [ΗΜΕΡΟΜΗΝΙΑ GO-LIVE]',
    intro:
      'Η πλατφόρμα Spotly (parkspotly.gr, mobile εφαρμογή και web εφαρμογή στο app.parkspotly.gr) λειτουργεί από την εταιρεία με νόμιμη επωνυμία «SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ» (Spotly Parking Management L.P.), διακριτικό τίτλο «SPOTLY», ΑΦΜ 803339090, αριθμό ΓΕΜΗ 194898201000 και έδρα επί της οδού Ρίμινι 14, 122 43 Αιγάλεω (εφεξής "εμείς", "η Εταιρεία"). Σεβόμαστε τα προσωπικά σας δεδομένα και δεσμευόμαστε να τα προστατεύουμε σύμφωνα με τον Γενικό Κανονισμό για την Προστασία Δεδομένων (ΓΚΠΔ / GDPR).',
    sections: [
      {
        title: '1. Ποια δεδομένα συλλέγουμε',
        bullets: [
          { label: 'Δεδομένα Ταυτοποίησης', text: 'Όνομα, Επώνυμο, Διεύθυνση Email, Αριθμός Τηλεφώνου. Η σύνδεση μπορεί να γίνει και μέσω λογαριασμού Google ή Apple.' },
          { label: 'Δεδομένα Οχήματος (Οδηγοί)', text: 'Αριθμός Κυκλοφορίας (Πινακίδα), Μάρκα/Μοντέλο, Χρώμα και, όπου δηλώνεται, κατηγορία οχήματος (Μηχανή, Μικρό, Μεσαίο, Μεγάλο/SUV, Van).' },
          { label: 'Πλατφόρμα εγγραφής και κράτησης', text: 'Καταγράφουμε την πλατφόρμα από την οποία δημιουργείτε λογαριασμό ή πραγματοποιείτε κράτηση: iOS, Android ή web.' },
          { label: 'Ανώνυμα στατιστικά web', text: 'Στο web χρησιμοποιούμε το Vercel Analytics και το Vercel Speed Insights για ανώνυμα στατιστικά επισκεψιμότητας και απόδοσης. Τα εργαλεία αυτά δεν χρησιμοποιούνται για να σας ταυτοποιήσουμε.' },
          { label: 'Δεδομένα Hosts', text: 'Για τη σύναψη του συμφωνητικού μίσθωσης (Master Lease) και την καταβολή των μισθωμάτων, συλλέγουμε επιπλέον: ΑΦΜ, ΑΤΑΚ ή στοιχεία ακινήτου, διεύθυνση της θέσης και τραπεζικό λογαριασμό (IBAN).' },
          { label: 'Δεδομένα Τοποθεσίας (GPS)', text: 'Συλλέγουμε δεδομένα τοποθεσίας σε πραγματικό χρόνο (εφόσον μας δώσετε άδεια) για να σας εμφανίσουμε τους κοντινότερους διαθέσιμους χώρους και να σας πλοηγήσουμε σε αυτούς.' },
          { label: 'Τοποθεσία κατά την κράτηση', text: 'Κατά τα πρώτα 60 λεπτά μιας κράτησης, και μόνο αν έχετε δώσει άδεια τοποθεσίας, η εφαρμογή ελέγχει αν βρίσκεστε κοντά στη θέση, για να σας εμφανίσει την επιλογή αναφοράς. Η τοποθεσία αυτή δεν αποθηκεύεται, εκτός αν υποβάλετε αναφορά.' },
          { label: 'Αναφορά πιασμένης θέσης', text: 'Όταν δηλώνετε ότι η θέση είναι πιασμένη, συλλέγουμε τη φωτογραφία που τραβάτε (η οποία μπορεί να περιλαμβάνει την πινακίδα του οχήματος που βρίσκεται στη θέση), την πινακίδα που αναγνωρίζεται από αυτήν και την τοποθεσία της συσκευής σας εκείνη τη στιγμή. Τα χρησιμοποιούμε για να ελέγξουμε την αναφορά και να αποτρέψουμε την κατάχρηση (νόμιμο συμφέρον και εκτέλεση της σύμβασης).' },
          { label: 'Οικονομικά Δεδομένα', text: 'Τα στοιχεία της κάρτας σας κρυπτογραφούνται και επεξεργάζονται απευθείας από τον συνεργάτη μας (Stripe). Το Spotly δεν αποθηκεύει τον αριθμό της κάρτας σας. Τηρούμε ιστορικό συναλλαγών, κρατήσεων και υπολοίπου Spotly Wallet.' },
          { label: 'Δεδομένα Επικοινωνίας & Χρήσης', text: 'Μηνύματα στο chat κράτησης μεταξύ Οδηγού και Host, κείμενα και φωτογραφίες καταχωρίσεων, στοιχεία προφίλ, αναφορές περιεχομένου ή χρηστών, αιτήματα υποστήριξης (συμπεριλαμβανομένων ερωτημάτων προς το Spot AI), καθώς και token ειδοποιήσεων της συσκευής σας (εφόσον αποδεχθείτε τις push ειδοποιήσεις).' },
        ],
      },
      {
        title: '2. Πώς χρησιμοποιούμε τα δεδομένα σας',
        bullets: [
          { text: 'Για τη δημιουργία και διαχείριση του λογαριασμού σας.' },
          { text: 'Για τη διεκπεραίωση των κρατήσεων και την εκτέλεση της εντολής απομακρυσμένου ανοίγματος της γκαραζόπορτας (Smart Entry).' },
          { text: 'Για την επεξεργασία των πληρωμών σας, την έκδοση παραστατικών και τη μηνιαία εκκαθάριση των μισθωμάτων προς τους Hosts.' },
          { text: 'Για την κατάρτιση και ηλεκτρονική υπογραφή του ιδιωτικού συμφωνητικού μίσθωσης (Master Lease) με τους Hosts και την υποστήριξη της δήλωσής του στο myAADE/TAXISnet.' },
          { text: 'Για την αποστολή ειδοποιήσεων σχετικών με τις κρατήσεις σας (email και push) — π.χ. υπενθυμίσεις λήξης, επιβεβαιώσεις, μηνύματα chat.' },
          { text: 'Για την πρόληψη κατάχρησης της πλατφόρμας (π.χ. έλεγχοι ασφαλείας κατά τη σύνδεση), την εφαρμογή πολιτικής μηδενικής ανοχής σε προσβλητικό περιεχόμενο και την επίλυση διαφορών.' },
          { text: 'Για τη βελτίωση της Πλατφόρμας μας.' },
          { text: 'Για την καταγραφή της πλατφόρμας εγγραφής και κράτησης (iOS, Android ή web), ώστε η κράτηση να εκτελεστεί στο κανάλι από το οποίο έγινε.' },
          { text: 'Για ανώνυμα στατιστικά επισκεψιμότητας και απόδοσης του web, μέσω Vercel Analytics και Vercel Speed Insights.' },
          { text: 'Για απαντήσεις του Spot AI, μόνο αφού δώσετε ρητή άδεια μέσα στην εφαρμογή να σταλεί η συνομιλία στην Google Gemini.' },
        ],
      },
      {
        title: '3. Κοινοποίηση Δεδομένων σε Τρίτους',
        intro: 'Δεν πουλάμε τα προσωπικά σας δεδομένα. Ενδέχεται να τα μοιραστούμε με:',
        bullets: [
          { label: 'Μεταξύ Χρηστών', text: 'Ο Host βλέπει το όνομα και τον αριθμό κυκλοφορίας του Οδηγού για την ταυτοποίηση της κράτησης. Ο Οδηγός βλέπει την ακριβή διεύθυνση και τις οδηγίες πρόσβασης της θέσης μετά την κράτηση. Το τηλέφωνο του Host το βλέπει μόνο ο Οδηγός που έχει κράτηση στη θέση του, όταν πατήσει SOS ή όταν λείπει ο κωδικός πρόσβασης, και ο γείτονας με τον οποίο ο Host έχει συνδεθεί στο Spotly Neighbors. Η σύμβαση παροχής υπηρεσίας στάθμευσης συνάπτεται με την Εταιρεία, όχι απευθείας με τον Host.' },
          { label: 'Φορέας και παρκαδόρος', text: 'Όταν η κράτηση αφορά επαγγελματικό χώρο στάθμευσης τρίτου, κοινοποιούμε το όνομα, την πινακίδα και την κατηγορία οχήματος στον Φορέα και στον παρκαδόρο του συγκεκριμένου χώρου, αποκλειστικά για την εκτέλεση της υπηρεσίας στάθμευσης.' },
          { label: 'Παρόχους Υπηρεσιών', text: 'Stripe (πληρωμές), Supabase (φιλοξενία βάσης δεδομένων και ταυτοποίηση), Google (χάρτες, σύνδεση), Apple (σύνδεση), Resend (αποστολή email), Expo (push ειδοποιήσεις), Cloudflare (ασφάλεια), Vercel (Vercel Analytics και Speed Insights: ανώνυμα στατιστικά επισκεψιμότητας και απόδοσης του web), Functional Software, Inc. (Sentry, αναφορές σφαλμάτων της εφαρμογής, αποθήκευση στην Ευρωπαϊκή Ένωση), καθώς και παρόχους cloud hosting.' },
          { label: 'Αναφορές σφαλμάτων (Sentry)', text: 'Όταν παρουσιάζεται σφάλμα ή απρόσμενος τερματισμός της εφαρμογής, το Spotly στέλνει τεχνική αναφορά στην Functional Software, Inc. (Sentry), η οποία ενεργεί ως εκτελούσα την επεξεργασία για λογαριασμό μας και αποθηκεύει τα δεδομένα σε υποδομή στην Ευρωπαϊκή Ένωση. Η αναφορά χρησιμοποιείται αποκλειστικά για τη διάγνωση και τη διόρθωση βλαβών και περιλαμβάνει τον τύπο της συσκευής, την έκδοση του λειτουργικού συστήματος και της εφαρμογής, το αναγνωριστικό του λογαριασμού σας και τεχνικά στοιχεία του σφάλματος. Δεν περιλαμβάνει διεύθυνση IP, email, τηλέφωνο, ΑΦΜ, IBAN, διεύθυνση κατοικίας, στοιχεία πληρωμής ή κλειδιά πρόσβασης. Νομική βάση είναι το έννομο συμφέρον μας για την ασφαλή και αξιόπιστη λειτουργία της υπηρεσίας. Οι αναφορές διατηρούνται για έως 90 ημέρες και δεν χρησιμοποιούνται για διαφήμιση ή κατάρτιση προφίλ. Μπορείτε να ζητήσετε τη διαγραφή τους στο info@parkspotly.gr.' },
          { label: 'Υποστήριξη AI (Google Gemini)', text: 'Πριν σταλεί το πρώτο μήνυμα, η εφαρμογή ζητά τη ρητή άδειά σας. Αν τη δώσετε, προωθούμε στην Google LLC (υπηρεσία Google Gemini) το κείμενο που πληκτρολογείτε ή την απομαγνητοφώνηση φωνής, τα πρόσφατα μηνύματα της ίδιας συνομιλίας Spot, τη γλώσσα της εφαρμογής και ένα αναγνωριστικό συνεδρίας. Αν είστε συνδεδεμένοι, το αίτημα συνδέεται με τον λογαριασμό Spotly. Δεν στέλνουμε αριθμό κάρτας. Το αίτημα περνά πρώτα από τον server του Spotly και μετά στην Gemini, μόνο για να παραχθεί η απάντηση. Η Google επεξεργάζεται το περιεχόμενο αυτό σύμφωνα με τους όρους του Gemini API και τον ΓΚΠΔ για χρήστες στην Ευρωπαϊκή Ένωση. Δεν πουλάμε αυτά τα δεδομένα. Την άδεια την ανακαλείτε ανά πάσα στιγμή από Βοήθεια και Υποστήριξη → Κοινοποίηση δεδομένων Spot AI. Μην γράφετε αριθμούς καρτών ή άλλα μη απαραίτητα προσωπικά δεδομένα σε αυτά τα μηνύματα.' },
          { label: 'Ανάλυση φωτογραφίας και πινακίδας', text: 'Για την ανάλυση της φωτογραφίας και την ανάγνωση της πινακίδας χρησιμοποιούμε εξωτερικούς παρόχους (Google και Plate Recognizer). Ορισμένοι από αυτούς μπορεί να επεξεργάζονται δεδομένα εκτός του Ευρωπαϊκού Οικονομικού Χώρου, με τις κατάλληλες εγγυήσεις που προβλέπει ο ΓΚΠΔ.' },
          { label: 'Φορολογικές Αρχές', text: 'Στοιχεία των συμφωνητικών μίσθωσης των Hosts δηλώνονται στην ΑΑΔΕ (myAADE/TAXISnet) όπως απαιτεί ο νόμος.' },
          { label: 'Αρχές Επιβολής του Νόμου', text: 'Εάν ζητηθεί νομίμως στο πλαίσιο διερεύνησης αδικημάτων.' },
        ],
      },
      {
        title: '4. Διατήρηση Δεδομένων',
        paragraphs: [
          'Διατηρούμε τα δεδομένα σας για όσο διάστημα διατηρείτε λογαριασμό στο Spotly. Στοιχεία συναλλαγών, παραστατικών και συμφωνητικών μίσθωσης διατηρούνται για όσο απαιτείται από τη φορολογική και εμπορική νομοθεσία, ακόμη και μετά τη διαγραφή του λογαριασμού.',
          'Οι φωτογραφίες και οι πινακίδες που αναγνωρίστηκαν σε αναφορές πιασμένης θέσης διαγράφονται 90 ημέρες μετά το κλείσιμο της αναφοράς. Διατηρείται μόνο το αποτέλεσμα της αναφοράς.',
          'Διατηρούμε το ιστορικό προειδοποιήσεων και αναστολών λογαριασμού για όσο χρειάζεται για την εφαρμογή του κανόνα των 12 μηνών.',
        ],
      },
      {
        title: '5. Τα Δικαιώματά σας (GDPR)',
        intro: 'Ως κάτοικος της Ευρωπαϊκής Ένωσης, έχετε τα εξής δικαιώματα:',
        bullets: [
          { label: 'Δικαίωμα Πρόσβασης & Διόρθωσης', text: 'Να ζητήσετε αντίγραφο των δεδομένων σας και να τα διορθώσετε.' },
          { label: 'Δικαίωμα Διαγραφής', text: 'Να ζητήσετε τη διαγραφή του λογαριασμού σας — διατίθεται και απευθείας μέσα από την εφαρμογή.' },
          { label: 'Δικαίωμα Φορητότητας', text: 'Να λάβετε τα δεδομένα σας σε δομημένη, κοινώς χρησιμοποιούμενη μορφή.' },
          { label: 'Δικαίωμα Εναντίωσης', text: 'Να ανακαλέσετε τη συγκατάθεσή σας ανά πάσα στιγμή: για τοποθεσία ή ειδοποιήσεις από τις ρυθμίσεις της συσκευής, και για το Spot AI από Βοήθεια και Υποστήριξη μέσα στην εφαρμογή.' },
          { label: 'Δικαίωμα Καταγγελίας', text: 'Να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr).' },
        ],
      },
      {
        title: '6. Περιεχόμενο χρηστών και αποδεκτή χρήση',
        paragraphs: [
          'Η εφαρμογή περιλαμβάνει chat μεταξύ χρηστών και καταχωρίσεις που δημιουργούν οι Hosts. Η Spotly εφαρμόζει πολιτική μηδενικής ανοχής σε προσβλητικό περιεχόμενο και σε καταχρηστική συμπεριφορά. Απαγορεύεται περιεχόμενο παράνομο, υβριστικό, απειλητικό, ρατσιστικό, σεξουαλικού περιεχομένου, παρενοχλητικό, καθώς και πλαστοπροσωπία, spam ή προσβολή δικαιωμάτων τρίτων, σε μηνύματα, καταχωρίσεις, φωτογραφίες και στοιχεία προφίλ.',
          'Κάθε χρήστης μπορεί να αναφέρει περιεχόμενο ή άλλον χρήστη μέσα από την εφαρμογή· οι αναφορές εξετάζονται εντός 24 ωρών. Μπορείτε να αποκλείσετε άλλον χρήστη. Περιεχόμενο που παραβιάζει τους Όρους Χρήσης αφαιρείται και οι λογαριασμοί που εμπλέκονται ενδέχεται να ανασταλούν ή να διαγραφούν οριστικά, χωρίς προειδοποίηση. Λεπτομέρειες στους Όρους Χρήσης.',
        ],
      },
    ],
    contactTitle: '7. Επικοινωνία',
    contactText: 'Για την άσκηση των δικαιωμάτων σας, επικοινωνήστε μαζί μας στο:',
  },
  en: {
    langLabel: 'English',
    back: 'Back to Home',
    badge: 'Data Protection (GDPR)',
    title1: 'Privacy',
    title2: 'Policy',
    updated: 'Last Updated: [GO-LIVE DATE]',
    intro:
      'The Spotly platform (parkspotly.gr, the mobile app, and the web app at app.parkspotly.gr) is operated by the company with the registered name «SPOTLY PARKING MANAGEMENT ΕΤΕΡΟΡΡΥΘΜΗ ΕΤΑΙΡΕΙΑ» (Spotly Parking Management L.P.), trade name «SPOTLY», VAT No. EL803339090, General Commercial Registry (ΓΕΜΗ) No. 194898201000, with its registered seat at Rimini 14, 122 43 Egaleo, Greece (hereinafter "we", "the Company"). We respect your personal data and are committed to protecting it in accordance with the General Data Protection Regulation (GDPR).',
    sections: [
      {
        title: '1. What data we collect',
        bullets: [
          { label: 'Identification Data', text: 'First name, last name, email address, phone number. Sign-in is also available via a Google or Apple account.' },
          { label: 'Vehicle Data (Drivers)', text: 'License plate number, make/model, color and, where declared, vehicle category (Motorcycle, Small, Medium, Large/SUV, Van).' },
          { label: 'Sign-up and booking platform', text: 'We record the platform from which you create an account or make a booking: iOS, Android, or web.' },
          { label: 'Anonymous web statistics', text: 'On the web we use Vercel Analytics and Vercel Speed Insights for anonymous traffic and performance statistics. These tools are not used to identify you.' },
          { label: 'Host Data', text: 'To conclude the lease agreement (Master Lease) and pay out rent, we additionally collect: tax ID (ΑΦΜ), property identification number (ΑΤΑΚ) or property details, the spot\'s address, and bank account (IBAN).' },
          { label: 'Location Data (GPS)', text: 'We collect real-time location data (with your permission) to show you the nearest available spots and navigate you to them.' },
          { label: 'Location during a booking', text: 'During the first 60 minutes of a booking, and only if you have granted location permission, the app checks whether you are near the spot so it can show you the option to report a problem. This location is not stored unless you submit a report.' },
          { label: 'Occupied-spot reports', text: 'When you report that a spot is occupied, we collect the photo you take (which may show the license plate of the vehicle in the spot), the license plate recognized from it, and your device’s location at that moment. We use them to check the report and to prevent abuse (legitimate interest and performance of the contract).' },
          { label: 'Financial Data', text: 'Your card details are encrypted and processed directly by our partner (Stripe). Spotly does not store your card number. We keep a history of transactions, bookings, and your Spotly Wallet balance.' },
          { label: 'Communication & Usage Data', text: 'Booking chat messages between Driver and Host, listing text and photos, profile information, reports of content or users, support requests (including questions sent to Spot AI), and your device\'s notification token (if you accept push notifications).' },
        ],
      },
      {
        title: '2. How we use your data',
        bullets: [
          { text: 'To create and manage your account.' },
          { text: 'To process bookings and execute the remote garage-door opening command (Smart Entry).' },
          { text: 'To process your payments, issue tax documents, and settle monthly rent payouts to Hosts.' },
          { text: 'To prepare and electronically sign the private lease agreement (Master Lease) with Hosts and support its declaration to the Greek tax authority (myAADE/TAXISnet).' },
          { text: 'To send you notifications related to your bookings (email and push) — e.g. expiry reminders, confirmations, chat messages.' },
          { text: 'To prevent abuse of the platform (e.g. security checks at sign-in), enforce our zero-tolerance policy for objectionable content, and resolve disputes.' },
          { text: 'To improve our Platform.' },
          { text: 'To record the sign-up and booking platform (iOS, Android, or web), so the booking is carried out on the channel it was made from.' },
          { text: 'For anonymous web traffic and performance statistics, through Vercel Analytics and Vercel Speed Insights.' },
          { text: 'To answer Spot AI questions, only after you explicitly allow the app to send that conversation to Google Gemini.' },
        ],
      },
      {
        title: '3. Sharing Data with Third Parties',
        intro: 'We do not sell your personal data. We may share it with:',
        bullets: [
          { label: 'Between Users', text: "The Host sees the Driver's name and license plate for booking identification. The Driver sees the exact address and access instructions of the spot after booking. The Host's phone number is seen only by a Driver with a booking at the Host's spot, when the Driver taps SOS or when the access code is missing, and by a neighbor the Host is connected with in Spotly Neighbors. The parking service contract is formed with the Company, not directly with the Host." },
          { label: 'Operator and valet', text: 'When the booking is for a third-party professional parking facility, we share your name, license plate, and vehicle category with the Operator and with the valet of that facility, solely to perform the parking service.' },
          { label: 'Service Providers', text: 'Stripe (payments), Supabase (database hosting and authentication), Google (maps, sign-in), Apple (sign-in), Resend (email delivery), Expo (push notifications), Cloudflare (security), Vercel (Vercel Analytics and Speed Insights: anonymous web traffic and performance statistics), Functional Software, Inc. (Sentry, app error reports, stored in the European Union), and cloud hosting providers.' },
          { label: 'Error reports (Sentry)', text: 'When an error occurs or the app closes unexpectedly, Spotly sends a technical report to Functional Software, Inc. (Sentry), which acts as a processor on our behalf and stores the data on infrastructure in the European Union. The report is used solely to diagnose and fix faults. It includes the device type, the operating-system and app versions, your account identifier, and technical details of the error. It does not include an IP address, email address, phone number, tax identification number (ΑΦΜ), IBAN, home address, payment details, or access keys. The legal basis is our legitimate interest in the secure and reliable operation of the service. Reports are kept for up to 90 days and are not used for advertising or profiling. You can request their deletion at info@parkspotly.gr.' },
          { label: 'AI support (Google Gemini)', text: 'Before the first message is sent, the app asks for your explicit permission. If you allow it, we forward to Google LLC (Google Gemini) the text you type or the microphone transcript, the recent messages in that Spot conversation, the app language, and a session ID. If you are signed in, the request is linked to your Spotly account. We do not send your card number. The request goes first to Spotly’s server and then to Gemini, only so Gemini can write the reply. Google processes that content under the Gemini API terms and the GDPR for users in the European Union. We do not sell this data. You can withdraw permission at any time in the app under Help & Support → Spot AI data sharing. Do not include payment card numbers or other unnecessary personal data in those messages.' },
          { label: 'Photo and license plate analysis', text: 'To analyze the photo and read the license plate, we use external providers (Google and Plate Recognizer). Some of them may process data outside the European Economic Area, with the appropriate safeguards required by the GDPR.' },
          { label: 'Tax Authorities', text: "Details of Hosts' lease agreements are declared to the Greek tax authority (myAADE/TAXISnet) as required by law." },
          { label: 'Law Enforcement', text: 'If lawfully requested in the context of criminal investigations.' },
        ],
      },
      {
        title: '4. Data Retention',
        paragraphs: [
          'We retain your data for as long as you maintain a Spotly account. Transaction records, tax documents, and lease agreements are retained for as long as required by tax and commercial law, even after account deletion.',
          'Photos and recognized license plates from occupied-spot reports are deleted 90 days after the report is closed. Only the outcome of the report is kept.',
          'We keep the history of account warnings and suspensions for as long as needed to apply the 12-month rule.',
        ],
      },
      {
        title: '5. Your Rights (GDPR)',
        intro: 'As a resident of the European Union, you have the following rights:',
        bullets: [
          { label: 'Right of Access & Rectification', text: 'To request a copy of your data and have it corrected.' },
          { label: 'Right to Erasure', text: 'To request deletion of your account — also available directly within the app.' },
          { label: 'Right to Portability', text: 'To receive your data in a structured, commonly used format.' },
          { label: 'Right to Object', text: 'To withdraw your consent at any time: for location or notifications via your device settings, and for Spot AI via Help & Support inside the app.' },
          { label: 'Right to Lodge a Complaint', text: 'To file a complaint with the Hellenic Data Protection Authority (www.dpa.gr).' },
        ],
      },
      {
        title: '6. User content and acceptable use',
        paragraphs: [
          'The app includes user-to-user chat and Host-created listings. Spotly has a zero-tolerance policy for objectionable content and abusive behaviour. Illegal, abusive, threatening, racist, sexually explicit or harassing content, as well as impersonation, spam or infringement of third-party rights, is prohibited in messages, listings, photos and profile information.',
          'Any user may report content or another user from inside the app; reports are reviewed within 24 hours. You may block another user. Content that breaches the Terms of Use is removed, and accounts involved may be suspended or permanently deleted, without prior notice. See the Terms of Use for the full rules.',
        ],
      },
    ],
    contactTitle: '7. Contact',
    contactText: 'To exercise your rights, contact us at:',
  },
});
