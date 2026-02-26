import { format, parse } from 'date-fns';
import { MyDate } from './MyDate';

type DateInput = string | Date | MyDate;

// export function formatDate(
//   date: DateInput,
//   use24HourFormat: boolean = true
// ): string {
//   let dateObject: Date;

//   if (date instanceof MyDate) {
//     dateObject = date.getDate();
//   } else if (date instanceof Date) {
//     dateObject = date;
//   } else {
//     // Check if the date is already in DD-MM-YYYY format
//     const ddmmyyyyRegex = /^(\d{2})-(\d{2})-(\d{4})/;
//     if (ddmmyyyyRegex.test(date)) {
//       dateObject = parse(date, 'dd-MM-yyyy HH:mm:ss', new Date());
//     } else {
//       // Assume it's in MySQL format (yyyy-MM-dd HH:mm:ss)
//       dateObject = parse(date, 'yyyy-MM-dd HH:mm:ss', new Date());
//     }
//   }

//   const formatString = use24HourFormat
//     ? 'dd-MM-yyyy HH:mm:ss'
//     : 'dd-MM-yyyy hh:mm:ss a';

//   return format(dateObject, formatString);
// }
export function formatDate(
  date: DateInput,
  use24HourFormat: boolean = true,
  excludeTime: boolean = false,
): string {
  if (date === undefined || date === null) {
    return 'N/A'; // or any other placeholder you prefer
  }

  let dateObject: Date;

  if (date instanceof MyDate) {
    dateObject = date.getDate();
  } else if (date instanceof Date) {
    dateObject = date;
  } else if (typeof date === 'string') {
    // Check if the date is already in DD-MM-YYYY format
    const ddmmyyyyRegex = /^(\d{2})-(\d{2})-(\d{4})/;
    if (ddmmyyyyRegex.test(date)) {
      dateObject = parse(date, 'dd-MM-yyyy HH:mm:ss', new Date());
    } else {
      // Assume it's in MySQL format (yyyy-MM-dd HH:mm:ss)
      dateObject = parse(date, 'yyyy-MM-dd HH:mm:ss', new Date());
    }
  } else {
    return 'Invalid Date';
  }

  let formatString: string;
  if (excludeTime) {
    formatString = 'dd-MM-yyyy';
  } else {
    formatString = use24HourFormat
      ? 'dd-MM-yyyy HH:mm:ss'
      : 'dd-MM-yyyy hh:mm:ss a';
  }

  return format(dateObject, formatString);
}

export function formatDateOnly(date: DateInput): string {
  if (date === undefined || date === null) {
    return 'N/A';
  }

  let dateObject: Date;

  if (date instanceof MyDate) {
    dateObject = date.getDate();
  } else if (date instanceof Date) {
    dateObject = date;
  } else if (typeof date === 'string') {
    // String ke shuru aur aakhir se faltu space hatayein
    const trimmedDate = date.trim();

    // Regex se check karein ki format 'dd-MM-yyyy' jaisa hai ya nahi
    const ddmmyyyyRegex = /^(\d{2})-(\d{2})-(\d{4})/;

    if (ddmmyyyyRegex.test(trimmedDate)) {
      // Agar format 'dd-MM-yyyy' hai, toh usi format se parse karein.
      // Hum sirf date part parse kar rahe hain, isliye time ki zaroorat nahi.
      dateObject = parse(trimmedDate, 'dd-MM-yyyy', new Date());
    } else {
      // Baki sabke liye, maan lein ki format 'yyyy-MM-dd' (MySQL format) jaisa hai.
      // Yeh '2023-12-25' aur '2023-12-25 10:30:00' dono ko handle kar lega,
      // kyunki hum sirf date part ('yyyy-MM-dd') parse kar rahe hain.
      dateObject = parse(trimmedDate, 'yyyy-MM-dd', new Date());
    }
  } else {
    return 'Invalid Date';
  }

  // Final check: Agar upar ke steps ke baad bhi date object valid nahi bana,
  // toh 'Invalid Date' return karein. Yeh ek suraksha kavach (safety net) hai.
  if (isNaN(dateObject.getTime())) {
    return 'Invalid Date';
  }

  // Hamesha 'dd-MM-yyyy' format mein hi output dein.
  return format(dateObject, 'dd-MM-yyyy');
}
