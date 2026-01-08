import React, { MouseEvent, useState } from 'react';
import { useEvent } from '../../hooks/useEvent';
import Icon from '@mdi/react';
import { mdiGoogle, mdiMicrosoftOutlook, mdiApple } from '@mdi/js';

const FrenchCalendar: React.FC<{ form: any }> = ({ form }) => {
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const [displayMonth, setDisplayMonth] = useState(currentMonth);
  const [displayYear, setDisplayYear] = useState(currentYear);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isForm, setIsForm] = useState<boolean>(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [dateChoice, setDateChoice] = useState<string | null>(null);
  const [hourChoice, setHourChoice] = useState<string | null>(null);

  const frenchHolidays = [
    '01-01', '05-01', '05-08', '07-14', '08-15', '11-01', '11-11', '12-25',
    '04-01', '05-20'
  ];

  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  const dayNames = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'];

  const generateMonthData = (year: number, month: number) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const weeks: (Date | null)[][] = [];
    let currentWeek: (Date | null)[] = [];

    for (let i = 0; i < (firstDay.getDay() + 6) % 7; i++) {
      currentWeek.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      currentWeek.push(date);

      if (date.getDay() === 0 || day === daysInMonth) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    }

    return weeks;
  };

  const canGoPrevious = () => !(displayMonth === currentMonth && displayYear === currentYear);
  const canGoNext = () => {
    const nextMonth = displayMonth + 1;
    const nextYear = displayYear;
    return (nextYear * 12 + nextMonth) <= (currentYear * 12 + currentMonth + 2);
  };

  const goPrevious = () => {
    if (canGoPrevious()) {
      if (displayMonth === 0) {
        setDisplayMonth(11);
        setDisplayYear(prev => prev - 1);
      } else {
        setDisplayMonth(prev => prev - 1);
      }
    }
  };

  const goNext = () => {
    if (canGoNext()) {
      if (displayMonth === 11) {
        setDisplayMonth(0);
        setDisplayYear(prev => prev + 1);
      } else {
        setDisplayMonth(prev => prev + 1);
      }
    }
  };

  const isHoliday = (date: Date | null) => {
    if (!date) return false;
    const monthDay = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return frenchHolidays.includes(monthDay);
  };

  const isWeekend = (date: Date | null) => date ? date.getDay() === 0 || date.getDay() === 6 : false;

  const isPastDay = (date: Date | null) => {
    if (!date) return false;
    const today = new Date(currentYear, currentMonth, currentDate.getDate());
    return date < today && (displayYear < currentYear || (displayYear === currentYear && displayMonth <= currentMonth));
  };

  const isToday = (date: Date | null) =>
    date?.getDate() === currentDate.getDate() &&
    date.getMonth() === currentDate.getMonth() &&
    date.getFullYear() === currentDate.getFullYear();

  const isSelectable = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDay = new Date(date);
    selectedDay.setHours(0, 0, 0, 0);

    // Check if the date is today
    const isToday = selectedDay.getTime() === today.getTime();

    // Calculate the next 2 business days
    const nextBusinessDays: Date[] = [];
    const tempDate = new Date(today);

    // Find the next 2 business days
    while (nextBusinessDays.length < 2) {
      tempDate.setDate(tempDate.getDate() + 1);
      if (!isWeekend(tempDate) && !isHoliday(tempDate)) {
        nextBusinessDays.push(new Date(tempDate));
      }
    }

    // Check if the date is one of the next 2 business days
    const isNextBusinessDay = nextBusinessDays.some(businessDay => {
      const businessDayTime = new Date(businessDay);
      businessDayTime.setHours(0, 0, 0, 0);
      return businessDayTime.getTime() === selectedDay.getTime();
    });

    return (
      !isPastDay(date) &&
      !isHoliday(date) &&
      !isWeekend(date) &&
      (isToday || isNextBusinessDay)
    );
  };

  const handleDayClick = (date: Date) => {
    if (isSelectable(date)) {
      setSelectedDate(date);
      setDateChoice(formatDate(date)); // Mettre à jour la dateChoice
    }
  };

  const handleSlotClick = (slot: string) => {
    setSelectedSlot(slot);
    setHourChoice(formatTime(slot)); // Mettre à jour l'heureChoice
  };

  const generateTimeSlots = () => {
    const slots = [];
    const start = 10 * 60;
    const end = 19 * 60;
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    for (let time = start; time <= end; time += 15) {
      if (time > currentTime || !selectedDate || selectedDate.toDateString() !== now.toDateString()) {
        const hours = Math.floor(time / 60);
        const minutes = time % 60;
        const label = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        slots.push(label);
      }
    }

    return slots;
  };

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    return `${hours}:${minutes}`;
  };

  const previousStep = () => {
    if (isForm) {
      setIsForm(false);
    }

    if (hourChoice) {
      setSelectedSlot(null);
      setHourChoice(null);
      // return;
    }
    if (dateChoice) {
      setSelectedDate(null);
      setDateChoice(null);
      // return;
    }
  };

  const weeks = generateMonthData(displayYear, displayMonth);

  const [isValidate, setIsValidate] = useState(false);

  const handleSubmitData = useEvent(async (event?: MouseEvent<HTMLButtonElement>) => {
    event?.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    await fetch("http://localhost/back_rdv/api/save-lead/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        date: dateChoice,
        hour: hourChoice,
        ...form
      }),
    }).then((res) => res.json()).then((data) => {
      if(data.success){
        setIsValidate(true);
        setIsForm(true);
      }
    });
  });

  const getStartEndDates = () => {
    if (!dateChoice || !hourChoice) return null;

    const start = new Date(`${dateChoice}T${hourChoice}:00`);
    const end = new Date(start.getTime() + 15 * 60 * 1000);

    const toGoogleFormat = (date: Date) =>
      date.toISOString().replace(/[-:]|\.\d{3}/g, '');

    const toICSFormat = (date: Date) =>
      date.toISOString().replace(/[-:]|\.\d{3}/g, '');

    return {
      start,
      end,
      googleStart: toGoogleFormat(start),
      googleEnd: toGoogleFormat(end),
      startISO: start.toISOString(),
      endISO: end.toISOString(),
    };
  };

  const calendar = getStartEndDates();

  const icsContent = `
  BEGIN:VCALENDAR
  VERSION:2.0
  PRODID:-//Vocalcom//RDV//FR
  BEGIN:VEVENT
  DTSTART:${calendar?.googleStart}
  DTEND:${calendar?.googleEnd}
  SUMMARY:Rendez-vous avec un expert Vocalcom
  DESCRIPTION:Échange personnalisé avec un expert Vocalcom
  END:VEVENT
  END:VCALENDAR
`.trim();

  return (
    <div className="p-6 font-sans w-full md:w-[95%] xl:flex relative lg:gap-x-4 lg:w-full shadow-lg rounded-lg mx-auto">
      <div className={`${!dateChoice ? 'block xl:w-1/2 xl:flex' : 'hidden xl:w-1/3'} flex flex-col gap-y-3 items-center justify-center xl:pr-5 xl:border-r-[1px] lg:border-gray-200`}>
        <p className='text-center text-sm text-slate-600 lg:text-[13px]'>Merci ! Prenez rendez-vous avec un de nos experts pour construire votre devis ensemble.</p>
        <p className='hidden lg:w-full lg:text-left text-[13px] lg:flex lg:items-center lg:gap-x-1 lg:justify-center'>
          <svg viewBox="0 0 24 24" fill="none" className='w-5 h-5' xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12 7V12L14.5 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#fc5f44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
          <strong className='text-gray-600'>15</strong> min
        </p>
        {(selectedDate && selectedSlot) && <p className='hidden lg:w-full lg:text-left text-[13px] lg:flex lg:items-center lg:gap-x-1 lg:justify-center'>
          <svg viewBox="0 0 24 24" className='w-5 h-5' fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fillRule="evenodd" clipRule="evenodd" d="M7 1.75C7.41421 1.75 7.75 2.08579 7.75 2.5V3.26272C8.41203 3.24999 9.1414 3.24999 9.94358 3.25H14.0564C14.8586 3.24999 15.588 3.24999 16.25 3.26272V2.5C16.25 2.08579 16.5858 1.75 17 1.75C17.4142 1.75 17.75 2.08579 17.75 2.5V3.32709C18.0099 3.34691 18.2561 3.37182 18.489 3.40313C19.6614 3.56076 20.6104 3.89288 21.3588 4.64124C22.1071 5.38961 22.4392 6.33855 22.5969 7.51098C22.6472 7.88567 22.681 8.29459 22.7037 8.74007C22.7337 8.82106 22.75 8.90861 22.75 9C22.75 9.06932 22.7406 9.13644 22.723 9.20016C22.75 10.0021 22.75 10.9128 22.75 11.9436V14.0564C22.75 15.8942 22.75 17.3498 22.5969 18.489C22.4392 19.6614 22.1071 20.6104 21.3588 21.3588C20.6104 22.1071 19.6614 22.4392 18.489 22.5969C17.3498 22.75 15.8942 22.75 14.0564 22.75H9.94359C8.10583 22.75 6.65019 22.75 5.51098 22.5969C4.33856 22.4392 3.38961 22.1071 2.64124 21.3588C1.89288 20.6104 1.56076 19.6614 1.40314 18.489C1.24997 17.3498 1.24998 15.8942 1.25 14.0564V11.9436C1.24999 10.9127 1.24998 10.0021 1.27701 9.20017C1.25941 9.13645 1.25 9.06932 1.25 9C1.25 8.90862 1.26634 8.82105 1.29627 8.74006C1.31895 8.29458 1.35276 7.88566 1.40314 7.51098C1.56076 6.33856 1.89288 5.38961 2.64124 4.64124C3.38961 3.89288 4.33856 3.56076 5.51098 3.40313C5.7439 3.37182 5.99006 3.34691 6.25 3.32709V2.5C6.25 2.08579 6.58579 1.75 7 1.75ZM2.76309 9.75C2.75032 10.4027 2.75 11.146 2.75 12V14C2.75 15.9068 2.75159 17.2615 2.88976 18.2892C3.02502 19.2952 3.27869 19.8749 3.7019 20.2981C4.12511 20.7213 4.70476 20.975 5.71085 21.1102C6.73851 21.2484 8.09318 21.25 10 21.25H14C15.9068 21.25 17.2615 21.2484 18.2892 21.1102C19.2952 20.975 19.8749 20.7213 20.2981 20.2981C20.7213 19.8749 20.975 19.2952 21.1102 18.2892C21.2484 17.2615 21.25 15.9068 21.25 14V12C21.25 11.146 21.2497 10.4027 21.2369 9.75H2.76309ZM21.1683 8.25H2.83168C2.8477 8.06061 2.86685 7.88123 2.88976 7.71085C3.02502 6.70476 3.27869 6.12511 3.7019 5.7019C4.12511 5.27869 4.70476 5.02502 5.71085 4.88976C6.73851 4.75159 8.09318 4.75 10 4.75H14C15.9068 4.75 17.2615 4.75159 18.2892 4.88976C19.2952 5.02502 19.8749 5.27869 20.2981 5.7019C20.7213 6.12511 20.975 6.70476 21.1102 7.71085C21.1331 7.88123 21.1523 8.06061 21.1683 8.25Z" fill="#fc5f44"></path> </g></svg>
          <strong className="text-gray-600">{selectedSlot}</strong>, {selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </p>}
      </div>

      <div className={`${!dateChoice ? 'xl:w-1/2' : 'xl:w-full'}`}>
        {(dateChoice && !isValidate) && <button onClick={previousStep} className='cursor-pointer px-3 py-1 mb-3 text-[#FF451A] hover:text-white duration-300 ease-in-out hover:bg-[#FF451A]/50 w-11 lg:w-10 h-11 lg:h-10 rounded-full border-gray-100 border-[2px] flex items-center justify-center'>
          <svg viewBox="0 0 1024 1024" className="w-3 h-3" version="1.1" xmlns="http://www.w00/svg" fill="currentColor"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M768 903.232l-50.432 56.768L256 512l461.568-448 50.432 56.768L364.928 512z" fill="currentColor"></path></g></svg>
        </button>}

        {!isForm && 
        <div className={`${!dateChoice ? '' : 'lg:flex lg:justify-between'} gap-5`}>
          <div className={`${!dateChoice ? 'block' : 'hidden lg:w-2/3'} lg:block`}>
            <p className='font-bold my-3 lg:mt-3 lg:hidden text-center text-lg'>Choisissez un jour</p>
            <p className='hidden lg:block font-bold my-3 lg:mt-0 text-center text-lg'>Sélectionnez la date et l'heure</p>
            <div className="flex justify-between gap-x-2 items-center mb-4 mx-auto">
              <button
                onClick={goPrevious}
                disabled={!canGoPrevious()}
                className={`px-3 py-1 rounded-full duration-300 flex-shrink-0 hover:ease-in-out w-10 h-10 flex items-center justify-center ${canGoPrevious()
                  ? 'bg-[#FF451A]/80 !text-white hover:bg-[#CC3715] cursor-pointer'
                  : 'bg-white text-gray-400 cursor-not-allowed'
                  }`}
              >
                <svg viewBox="0 0 1024 1024" className="w-3 h-3" version="1.1" xmlns="http://www.w00/svg" fill="currentColor"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M768 903.232l-50.432 56.768L256 512l461.568-448 50.432 56.768L364.928 512z" fill="currentColor"></path></g></svg>
              </button>
              <h2 className="text-lg font-medium lowercase whitespace-nowrap lg:font-light lg:text-gray-900 lg:text-sm text-gray-800">
                {monthNames[displayMonth]} {displayYear}
              </h2>
              <button
                onClick={goNext}
                disabled={!canGoNext()}
                className={`px-3 py-1 rounded-full duration-300 flex-shrink-0 hover:ease-in-out w-10 h-10 flex items-center justify-center ${canGoNext()
                  ? 'bg-[#FF451A]/80 !text-white hover:bg-[#CC3715] cursor-pointer'
                  : 'bg-white text-gray-400 cursor-not-allowed'
                  }`}
              >
                <svg viewBox="0 0 1024 1024" className="w-3 h-3" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M256 120.768L306.432 64 768 512l-461.568 448L256 903.232 659.072 512z" fill="currentColor"></path></g></svg>
              </button>
            </div>
            <div className="bg-white">
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day, i) => (
                  <div key={i} className="text-center text-sm font-medium lg:font-light lg:text-gray-900 lg:text-[13px] text-gray-500 py-1">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {weeks.flatMap((week, weekIndex) =>
                  week.map((date, dayIndex) => {
                    if (!date) return <div key={`${weekIndex}-${dayIndex}`} className="h-10" />;
                    const holiday = isHoliday(date);
                    const weekend = isWeekend(date);
                    const today = isToday(date);
                    const past = isPastDay(date);
                    const selected = selectedDate && date.toDateString() === selectedDate.toDateString();
                    return (
                      <div
                        key={date.toString()}
                        onClick={() => handleDayClick(date)}
                        className={`
                               flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0
                               text-sm lg:text-[15px] transition-colors duration-150 font-medium
                               ${selected
                            ? 'bg-[#FF451A] text-white'
                            : today
                              ? 'text-[#FF451A] font-extrabold border-[1px] cursor-pointer'
                              : past
                                ? 'text-gray-300'
                                : holiday
                                  ? 'text-gray-400'
                                  : weekend
                                    ? 'text-gray-400'
                                    : isSelectable(date)
                                      ? 'text-white bg-[#FF451A]/70 font-bold cursor-pointer hover:bg-[#CC3715]'
                                      : ''
                          }
                           `}
                      >
                        {date.getDate()}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* PLANNING */}
          {(selectedDate && !isForm) && (
            <div className='lg:max-h-[400px] lg:overflow-auto lg:w-1/3 2xl:w-1/2'>
              <h2 className='text-center text-lg font-bold lg:font-medium lg:text-sm lg:mb-3 lg:text-gray-900'>{selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
              <p className='font-medium my-3 lg:mt-3 lg:hidden text-center text-[17px]'>Choisissez un horaire</p>
              <p className='text-center text-[15px] mb-3 lg:text-[13px] lg:hidden'>Durée : 15 min</p>
              <div className="grid grid-cols-1 gap-3 text-md font-bold text-gray-500 lg:text-sm">
                {generateTimeSlots().map(slot => (
                  slot === selectedSlot ? (
                    <div
                      key={slot}
                      className="grid grid-cols-1 2xl:grid-cols-2 gap-1.5 py-3.5 lg:py-0"
                    >
                      <span className='bg-slate-600 text-white py-3.5 lg:py-2.5 rounded flex items-center justify-center'>{slot}</span>
                      <button onClick={handleSubmitData} className="cursor-pointer text-center bg-[#FF451A] text-white py-3 rounded hover:bg-[#FF451A]/90">
                        Confirmer
                      </button>
                    </div>
                  ) : (
                    <div
                      key={slot}
                      onClick={() => handleSlotClick(slot)}
                      className="border border-[#FF451A] rounded-md py-3.5 lg:py-2.5 lg:rounded text-center lg:font-medium bg-white hover:border-[#FF451A] hover:border-[2px] cursor-pointer"
                    >
                      {slot}
                    </div>
                  )
                ))}
              </div>
            </div>
          )}
        </div>}

        {(isValidate && selectedDate) && 
        <div className='flex flex-col gap-y-4 lg:h-full lg:items-center lg:justify-center'>
          <p className="text-center text-sm">
            Un <span className='font-bold text-primary'>conseiller dédié</span>, vous appellera sur le créneau horaire suivant : <br className='' /> <strong className='text-[#24B7C3]'>{selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</strong> à <strong className="text-[#24B7C3]">{selectedSlot}</strong>.
          </p>
          <div className="flex flex-col gap-2 lg:gap-1 text-white">
            {/* Google Calendar */}
            <a
              href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
                "Rendez-vous avec un expert Vocalcom"
              )}&dates=${calendar?.googleStart}/${calendar?.googleEnd}&details=${encodeURIComponent(
                "Échange personnalisé avec un expert Vocalcom"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#687cfe] px-4 py-3 rounded-lg border border-slate-200 transition"
            >
              <Icon path={mdiGoogle} className='w-4 h-4' />
              <span className="text-sm font-medium">
                Ajouter à votre calendrier Google
              </span>
            </a>

            {/* Outlook */}
            <a
              href={`https://outlook.live.com/calendar/0/action/compose?subject=${encodeURIComponent(
                "Rendez-vous avec un expert Vocalcom"
              )}&body=${encodeURIComponent(
                "Échange personnalisé avec un expert Vocalcom"
              )}&startdt=${encodeURIComponent(calendar?.startISO ?? "")}&enddt=${encodeURIComponent(
                calendar?.endISO ?? ""
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#f7666e] px-4 py-3 rounded-lg border border-slate-200 transition"
            >
              <Icon path={mdiMicrosoftOutlook} className='w-4 h-4' />
              <span className="text-sm font-medium">
                Ajouter à votre calendrier Outlook
              </span>
            </a>

            {/* Apple Calendar */}
            <a
              href={`data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`}
              download="rendez-vous-vocalcom.ics"
              className="flex items-center gap-3 bg-[#272a3a] px-4 py-3 rounded-lg border border-slate-200 transition"
            >
              <Icon path={mdiApple} className='w-4 h-4' />
              <span className="text-sm font-medium">
                Ajouter à votre calendrier Apple
              </span>
            </a>
          </div>
        </div>}
      </div>
    </div>
  );
};

export default FrenchCalendar;
