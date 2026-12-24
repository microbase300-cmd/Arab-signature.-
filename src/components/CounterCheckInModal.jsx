// Arab Signature Hotel & Suites — Counter Check-In & Booking Verification Modal
// Empowers Front Desk receptionists (Main Building & Extension Building) to verify online booking codes,
// confirm Paystack payment settlement, allocate keycard rooms, and complete guest check-in.

import React, { useState, useEffect } from 'react';
import { portalStore } from '../data/portalStore';
import { 
  X, Search, Key, CheckCircle2, User, Phone, Mail, MapPin, 
  Building2, Calendar, Clock, CreditCard, ShieldCheck, Printer, 
  MessageSquare, AlertCircle, Copy, Check, ArrowRight, Sparkles, Heart
} from 'lucide-react';
import { printFolioReceipt } from '../utils/printFolio';
import { shareReceiptImageToWhatsApp } from '../utils/receiptImageGenerator';

// Resolve a booking's exact room category type safely (supports legacy/cloud records)
function resolveBookingRoomType(booking, roomsList = []) {
  if (!booking) return '';
  const validTypes = new Set(
    (roomsList || []).map(r => String(r.type || '').trim().toLowerCase()).filter(Boolean)
  );
  // 1. Exact roomType field
  const rawType = String(booking.roomType || '').trim().toLowerCase();
  if (rawType && (validTypes.size === 0 || validTypes.has(rawType))) {
    return rawType;
  }
  // 2. Infer from roomName
  const rName = String(booking.roomName || '').trim().toLowerCase();
  if (rName) {
    if (rName.includes('super executive') || rName.includes('super-executive') || rName.includes('super exec')) return 'super-executive';
    if (rName.includes('diplomatic') || rName.includes('apartment') || rName.includes('parlour') || rName.includes('penthouse')) return 'suites';
    if (rName.includes('executive')) return 'executive';
    if (rName.includes('superior')) return 'superior';
    if (rName.includes('deluxe')) return 'deluxe';
    if (rName.includes('standard')) return 'standard';
  }
  // 3. Infer from nightly rate paid
  const nights = Math.max(1, Number(booking.nights) || 1);
  const nightlyRate = Math.round((Number(booking.amount) || 0) / nights);
  if (nightlyRate > 0 && Array.isArray(roomsList) && roomsList.length > 0) {
    const rateMatch = roomsList.find(r => Math.round(Number(r.price) || 0) === nightlyRate);
    if (rateMatch?.type) return String(rateMatch.type).trim().toLowerCase();
  }
  return '';
}

function isExtensionBooking(booking) {
  if (!booking) return false;
  const rName = String(booking.roomName || '').toLowerCase();
  const rType = String(booking.roomType || '').toLowerCase();
  return (
    rName.includes('ext') ||
    rName.includes('diplomatic') ||
    rType === 'suites' ||
    String(booking.id || '').toUpperCase().includes('EXT') ||
    String(booking.roomNumber || '').startsWith('1')
  );
}

export default function CounterCheckInModal({
  isOpen,
  onClose,
  deskBuilding = 'Main Building',
  currentStaffName = 'Front Desk Receptionist',
  rooms = [],
  onOpenReceipt = null,
  initialCode = ''
}) {
  const [codeInput, setCodeInput] = useState('');
  const [searchedBooking, setSearchedBooking] = useState(null);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedRoomNumber, setSelectedRoomNumber] = useState('');
  const [isCheckInSuccess, setIsCheckInSuccess] = useState(false);
  const [checkedInRecord, setCheckedInRecord] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [recentPendingBookings, setRecentPendingBookings] = useState([]);
  const [isIdVerified, setIsIdVerified] = useState(false);
  const [idVerificationError, setIdVerificationError] = useState('');

  // Load recent confirmed reservations awaiting check-in & sync from cloud
  useEffect(() => {
    if (isOpen) {
      const startCode = initialCode || '';
      setCodeInput(startCode);
      setSearchedBooking(null);
      setSearchError('');
      setIsIdVerified(false);
      setIdVerificationError('');
      setIsCheckInSuccess(false);
      setCheckedInRecord(null);

      const allBookings = portalStore.getBookings();
      const pending = allBookings
        .filter(b => b.status === 'Confirmed')
        .slice(0, 8);
      setRecentPendingBookings(pending);

      // Sync latest cloud reservations so bookings made on any mobile/desktop appear instantly
      portalStore.syncBookingsFromCloud().then(synced => {
        if (synced && Array.isArray(synced)) {
          const freshPending = synced
            .filter(b => b.status === 'Confirmed')
            .slice(0, 8);
          setRecentPendingBookings(freshPending);
        }
      });

      if (startCode) {
        handleLookup(startCode);
      }
    }
  }, [isOpen, initialCode]);

  if (!isOpen) return null;

  // Handle Lookup by code or phone (with asynchronous cloud registry lookup fallback)
  const handleLookup = async (codeToSearch = codeInput) => {
    const query = (codeToSearch || '').trim();
    if (!query) {
      setSearchError('Please enter a booking code or guest phone number.');
      setSearchedBooking(null);
      return;
    }

    setSearchError('');
    setIsIdVerified(false);
    setIdVerificationError('');
    setIsSearching(true);

    try {
      // 1. Check local store
      let found = portalStore.findBookingByCode(query);

      // 2. If not found locally, query cloud reservation registry
      if (!found) {
        found = await portalStore.fetchBookingFromCloud(query);
      }

      setIsSearching(false);

      if (!found) {
        setSearchError(`No reservation found matching "${query}". Please check the code from the customer's phone or email receipt.`);
        setSearchedBooking(null);
        return;
      }

      setSearchedBooking(found);
      setIsIdVerified(false);
      setIdVerificationError('');
      setIsCheckInSuccess(found.status === 'Checked In');

      // Auto-select ONLY a room matching the guest's exact booked category / rate
      const bookedType = resolveBookingRoomType(found, rooms);
      const isExt = isExtensionBooking(found);
      const targetBldg = isExt ? 'Extension Building' : 'Main Building';
      const inTargetWing = (r) =>
        r.building === targetBldg || (isExt ? String(r.roomNumber).startsWith('1') : String(r.roomNumber).startsWith('6'));
      const matchesBookedCategory = (r) =>
        !bookedType || String(r.type || '').trim().toLowerCase() === bookedType;

      let chosenRoom = '';
      if (found.roomNumber && found.roomNumber !== 'Unassigned') {
        const assignedObj = rooms.find(r => String(r.roomNumber) === String(found.roomNumber));
        if (!assignedObj || matchesBookedCategory(assignedObj)) {
          chosenRoom = String(found.roomNumber);
        }
      }

      if (!chosenRoom) {
        // Strictly prefer an available room of the EXACT matching category in the designated wing
        const matchingAvailInWing = rooms.find(
          r => r.status === 'available' && inTargetWing(r) && matchesBookedCategory(r)
        );
        const matchingAvailAnyWing = !matchingAvailInWing
          ? rooms.find(r => r.status === 'available' && matchesBookedCategory(r))
          : null;
        const picked = matchingAvailInWing || matchingAvailAnyWing;
        // Never silently auto-assign a different-priced room (e.g. ₦40,000 for a ₦30,000 booking)
        chosenRoom = picked ? String(picked.roomNumber) : '';
      }

      setSelectedRoomNumber(chosenRoom);
    } catch (err) {
      setIsSearching(false);
      setSearchError('Error connecting to hotel reservation database. Please try again.');
      setSearchedBooking(null);
    }
  };

  // Perform Check-In
  const handleConfirmCheckIn = () => {
    if (!searchedBooking) return;

    // Strict Receptionist Security Protocol: Cross-check customer name against registered reservation
    if (!isIdVerified) {
      setIdVerificationError(
        `Please confirm with the arriving guest that their name matches "${searchedBooking.guestName}", and tick the name confirmation box above before issuing keycards.`
      );
      return;
    }

    if (!selectedRoomNumber) {
      setSearchError('Please select a room number matching the guest\'s booked category to allocate keycard.');
      return;
    }

    // Strict Category / Rate Protection: Never accidentally assign a ₦40,000 room to a ₦30,000 booking
    const bookedType = resolveBookingRoomType(searchedBooking, rooms);
    const chosenRoomObj = rooms.find(r => String(r.roomNumber) === String(selectedRoomNumber));
    const bookedNightlyRate = Math.round(
      (Number(searchedBooking.amount) || 0) / Math.max(1, Number(searchedBooking.nights) || 1)
    );
    const chosenType = String(chosenRoomObj?.type || '').trim().toLowerCase();
    const isCategoryMismatch = Boolean(bookedType && chosenRoomObj && chosenType !== bookedType);

    if (isCategoryMismatch) {
      const ok = window.confirm(
        `⚠️ ROOM RATE MISMATCH!\n\n` +
        `Guest booked: ${searchedBooking.roomName || bookedType} (₦${bookedNightlyRate.toLocaleString()}/night)\n` +
        `Selected room: Room #${chosenRoomObj.roomNumber} - ${chosenRoomObj.name} (₦${Number(chosenRoomObj.price || 0).toLocaleString()}/night)\n\n` +
        `Click OK ONLY if management approved assigning a different room category. Otherwise click Cancel and choose a matching room.`
      );
      if (!ok) return;
    }

    try {
      const updated = portalStore.checkInGuestByCode(
        searchedBooking.id,
        selectedRoomNumber,
        currentStaffName
      );
      setCheckedInRecord(updated);
      setIsCheckInSuccess(true);
      setSearchedBooking(updated);
    } catch (err) {
      setSearchError(err.message || 'Check-in failed.');
    }
  };

  // Available rooms for this booking's wing
  const isBookingExtension = isExtensionBooking(searchedBooking);
  const bookingWingName = isBookingExtension ? 'Extension Building (100 Wing)' : 'Main Building (600 Wing)';
  const isCrossDesk = deskBuilding !== 'all' && (
    (deskBuilding === 'Main Building' && isBookingExtension) ||
    (deskBuilding === 'Extension Building' && !isBookingExtension)
  );

  const bookedRoomType = resolveBookingRoomType(searchedBooking, rooms);
  const bookedNightlyRate = searchedBooking
    ? Math.round((Number(searchedBooking.amount) || 0) / Math.max(1, Number(searchedBooking.nights) || 1))
    : 0;

  const candidateRooms = rooms.filter(r => {
    if (isBookingExtension) {
      return String(r.roomNumber).startsWith('1') || r.building === 'Extension Building';
    }
    return String(r.roomNumber).startsWith('6') || r.building === 'Main Building';
  });

  const matchingRooms = bookedRoomType
    ? candidateRooms.filter(r => String(r.type || '').trim().toLowerCase() === bookedRoomType)
    : candidateRooms;
  const otherRooms = bookedRoomType
    ? candidateRooms.filter(r => String(r.type || '').trim().toLowerCase() !== bookedRoomType)
    : [];
  const selectedRoomObj = rooms.find(r => String(r.roomNumber) === String(selectedRoomNumber)) || null;
  const hasSelectedRateMismatch = Boolean(
    bookedRoomType &&
    selectedRoomObj &&
    String(selectedRoomObj.type || '').trim().toLowerCase() !== bookedRoomType
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#14121a] border-2 border-[#d4af37]/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-gradient-to-r from-[#3d0519] via-[#4d0721] to-[#250210]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/50 flex items-center justify-center text-[#f3e5ab]">
              <Key size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-cinzel text-base sm:text-lg font-bold text-[#f3e5ab]">
                  Front Desk Counter Check-In
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-white text-[10px] font-mono font-bold">
                  {deskBuilding === 'all' ? 'All Wings' : deskBuilding}
                </span>
              </div>
              <p className="text-[11px] text-gray-300">
                Confirm guest booking code, verify Paystack payment &amp; issue RFID room keycard
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close check-in modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-sm">

          {/* Quick Search Bar */}
          <div className="p-4 rounded-2xl bg-[#1b050f] border border-[#d4af37]/30 space-y-3">
            <label className="block text-xs uppercase tracking-wider text-[#f3e5ab] font-bold flex items-center gap-1.5">
              <Search size={14} className="text-[#d4af37]" /> Enter Customer Booking Code / Phone
            </label>
            
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value);
                    setSearchError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleLookup();
                  }}
                  placeholder="e.g. ARS-BGD-7548BD or 08123456789"
                  className="w-full bg-black/60 border border-white/20 rounded-xl px-4 py-3 text-white text-sm font-mono tracking-wider focus:border-[#d4af37] focus:outline-none uppercase placeholder:normal-case placeholder:text-gray-500"
                />
              </div>

              <button
                type="button"
                onClick={() => handleLookup()}
                disabled={isSearching}
                className="px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all cursor-pointer active:scale-95 disabled:opacity-60"
                style={{
                  background: 'linear-gradient(135deg, #ffe58f 0%, #d4af37 50%, #b8860b 100%)',
                  color: '#000000',
                  fontWeight: '900'
                }}
              >
                {isSearching ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Search size={15} className="stroke-[2.5]" />
                    <span>Verify Code</span>
                  </>
                )}
              </button>
            </div>

            {/* Recent Pending Quick Selector */}
            {recentPendingBookings.length > 0 && !searchedBooking && (
              <div className="pt-2 border-t border-white/10">
                <span className="text-[10px] text-gray-400 block mb-1.5 font-medium">
                  Quick Select Arriving Online Reservations:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {recentPendingBookings.map(b => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setCodeInput(b.id);
                        handleLookup(b.id);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span className="text-[#f3e5ab] font-bold">{b.id}</span>
                      <span className="text-gray-400">({b.guestName})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search Error Banner */}
          {searchError && (
            <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-fadeIn">
              <AlertCircle size={16} className="text-rose-400 shrink-0" />
              <span>{searchError}</span>
            </div>
          )}

          {/* Success Check-In State */}
          {isCheckInSuccess && checkedInRecord && (
            <div className="p-5 rounded-2xl bg-gradient-to-b from-[#0a2315] to-[#04140b] border-2 border-emerald-400 text-center space-y-4 animate-fadeIn shadow-2xl">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                <CheckCircle2 size={34} />
              </div>

              <div>
                <span className="text-xs font-mono font-bold tracking-widest text-emerald-300 uppercase">
                  COUNTER CHECK-IN COMPLETE
                </span>
                <h4 className="text-xl font-cinzel font-bold text-white mt-1">
                  Guest Checked In to Room #{checkedInRecord.roomNumber}!
                </h4>
                <p className="text-xs text-gray-300 mt-1">
                  Primary Guest: <strong className="text-[#f3e5ab]">{checkedInRecord.guestName}</strong> &bull; Keycard RFID programmed &bull; Room status is now <span className="text-rose-400 font-bold uppercase">Occupied</span>.
                </p>
              </div>

              {/* Wi-Fi & Quick Info */}
              <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 text-xs text-left grid grid-cols-2 gap-2 text-gray-300 font-mono">
                <div>
                  <span className="text-[10px] text-gray-400 block">Wi-Fi Network:</span>
                  <strong className="text-white">Arab_Signature_HighSpeed_Guest</strong>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block">Wi-Fi Password:</span>
                  <strong className="text-[#f3e5ab]">ArabSignatureVIP</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => printFolioReceipt(checkedInRecord)}
                  className="py-2.5 px-3 rounded-xl bg-[#3d0519] hover:bg-[#520722] text-[#f3e5ab] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-[#d4af37]/40 shadow-md"
                >
                  <Printer size={14} />
                  <span>Print Receipt Folio</span>
                </button>

                <button
                  type="button"
                  onClick={() => shareReceiptImageToWhatsApp(checkedInRecord.phone, checkedInRecord)}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
                >
                  <MessageSquare size={14} />
                  <span>Send WhatsApp Slip</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs flex items-center justify-center transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {/* Verified Reservation Details (Before Check-In) */}
          {searchedBooking && !isCheckInSuccess && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Checked Out / Expired Banner */}
              {['Checked Out', 'Completed'].includes(searchedBooking.status) && (
                <div className="p-4 rounded-2xl bg-rose-950/80 border-2 border-rose-500 text-rose-200 text-xs flex items-start gap-3 shadow-xl">
                  <AlertCircle size={22} className="text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-sm text-white font-cinzel">⚠️ This Booking Code Has Expired</h5>
                    <p className="text-xs text-rose-200 mt-1 leading-relaxed">
                      Guest <strong>{searchedBooking.guestName}</strong> has completed check-out on Room #{searchedBooking.roomNumber || '—'}. The suite was vacated and this booking code has expired. It cannot be used to check in again.
                    </p>
                  </div>
                </div>
              )}

              {/* Header Status Bar */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${searchedBooking.status === 'Checked Out' ? 'bg-rose-400' : 'bg-emerald-400 animate-pulse'}`}></span>
                  <span className={`text-xs font-mono font-bold ${searchedBooking.status === 'Checked Out' ? 'text-rose-300' : 'text-emerald-300'}`}>
                    {searchedBooking.status === 'Checked Out' ? 'EXPIRED RESERVATION RECORD' : 'VERIFIED RESERVATION RECORD'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono">
                    {searchedBooking.paymentStatus === 'Paid' ? 'PAID IN FULL (Paystack)' : 'COUNTER PAYMENT REQUIRED'}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${searchedBooking.status === 'Checked Out' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}`}>
                    {searchedBooking.status}
                  </span>
                </div>
              </div>

              {/* Cross-Desk Wing Notice */}
              {isCrossDesk && (
                <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/40 text-amber-200 text-xs flex items-center gap-2">
                  <Building2 size={16} className="text-amber-400 shrink-0" />
                  <span>
                    <strong>Cross-Wing Notice:</strong> This suite belongs to <strong>{bookingWingName}</strong>. You may check them in directly from here and issue a {bookingWingName} keycard.
                  </span>
                </div>
              )}

              {/* FRONT DESK CUSTOMER NAME CROSS-CHECK NOTICE */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#2a1705] via-[#3d2005] to-[#1c0f03] border-2 border-amber-400/80 shadow-2xl space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300">
                      <ShieldCheck size={20} className="stroke-[2.5]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-black tracking-widest text-amber-300 uppercase block">
                        FRONT DESK PROTOCOL
                      </span>
                      <h4 className="text-sm sm:text-base font-cinzel font-bold text-white">
                        Customer Name Confirmation
                      </h4>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-400/50">
                    NAME VERIFICATION
                  </span>
                </div>

                {/* Customer Name Highlight Box */}
                <div className="p-3 sm:p-3.5 rounded-xl bg-black/70 border border-amber-400/40 flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block font-semibold">
                      Registered Customer Full Name
                    </span>
                    <span className="text-lg sm:text-xl font-cinzel font-black text-[#f3e5ab] tracking-wide flex items-center gap-1.5 mt-0.5">
                      <User size={18} className="text-[#d4af37]" />
                      {searchedBooking.guestName}
                    </span>
                  </div>
                  {searchedBooking.phone && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block font-semibold">
                        Registered Mobile
                      </span>
                      <span className="text-xs sm:text-sm font-mono font-bold text-gray-200">
                        {searchedBooking.phone}
                      </span>
                    </div>
                  )}
                </div>

                {/* Instructions */}
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  ⚠️ <strong>Receptionist Instruction:</strong> Please cross-check and confirm with the customer that their full name matches <strong className="text-white underline decoration-[#d4af37]">"{searchedBooking.guestName}"</strong> before issuing an RFID room keycard or confirming check-in.
                </p>

                {/* Interactive Verification Checkbox */}
                <label className={`flex items-start gap-2.5 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                  isIdVerified 
                    ? 'bg-emerald-950/50 border-emerald-400 text-emerald-200 shadow-lg' 
                    : 'bg-black/50 border-amber-400/50 text-amber-100 hover:bg-black/70'
                }`}>
                  <input
                    type="checkbox"
                    checked={isIdVerified}
                    onChange={(e) => {
                      setIsIdVerified(e.target.checked);
                      if (e.target.checked) setIdVerificationError('');
                    }}
                    className="mt-0.5 w-4 h-4 accent-amber-500 rounded cursor-pointer"
                  />
                  <span className="text-xs leading-snug">
                    <strong>Name Confirmed:</strong> I have confirmed with the arriving guest that their name matches <strong>"{searchedBooking.guestName}"</strong>.
                  </span>
                </label>

                {idVerificationError && (
                  <div className="p-2.5 rounded-lg bg-rose-950/80 border border-rose-500/60 text-rose-200 text-xs flex items-center gap-2 animate-fadeIn">
                    <AlertCircle size={15} className="text-rose-400 shrink-0" />
                    <span>{idVerificationError}</span>
                  </div>
                )}
              </div>

              {/* 2-Column Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                
                {/* Guest Particulars */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                  <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold border-b border-white/10 pb-1 flex items-center justify-between">
                    <span>Guest Information</span>
                    <User size={12} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block">Primary Guest:</span>
                    <strong className="text-white text-sm">{searchedBooking.guestName}</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block">Phone / WhatsApp:</span>
                    <span className="text-gray-200 font-mono">{searchedBooking.phone || 'N/A'}</span>
                  </div>
                  {searchedBooking.email && (
                    <div>
                      <span className="text-gray-400 text-[10px] block">Email Address:</span>
                      <span className="text-gray-200 font-mono truncate block">{searchedBooking.email}</span>
                    </div>
                  )}
                  {searchedBooking.homeAddress && (
                    <div>
                      <span className="text-gray-400 text-[10px] block">Residential Address:</span>
                      <span className="text-gray-300 text-[11px] truncate block">{searchedBooking.homeAddress}</span>
                    </div>
                  )}
                  {searchedBooking.nextOfKinName && (
                    <div>
                      <span className="text-gray-400 text-[10px] block">Emergency Contact:</span>
                      <span className="text-gray-300 text-[11px]">
                        {searchedBooking.nextOfKinName} ({searchedBooking.nextOfKinPhone})
                      </span>
                    </div>
                  )}
                </div>

                {/* Stay & Billing */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2">
                  <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold border-b border-white/10 pb-1 flex items-center justify-between">
                    <span>Stay &amp; Settlement</span>
                    <Building2 size={12} className="text-[#d4af37]" />
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block">Suite Reserved:</span>
                    <strong className="text-[#f3e5ab] text-sm">{searchedBooking.roomName || 'Executive Suite'}</strong>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-400 text-[10px] block">Check-In:</span>
                      <span className="text-white font-medium">{searchedBooking.checkIn}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] block">Check-Out:</span>
                      <span className="text-white font-medium">{searchedBooking.checkOut}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-gray-400 text-[10px] block">Duration:</span>
                      <span className="text-white font-medium">{searchedBooking.nights} Night(s)</span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[10px] block">Total Amount:</span>
                      <strong className="text-emerald-400">₦{Number(searchedBooking.amount || 0).toLocaleString()}</strong>
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block">Payment Reference:</span>
                    <span className="text-gray-300 font-mono text-[10px] truncate block">
                      {searchedBooking.paystackReference || searchedBooking.paymentRef || 'Verified'}
                    </span>
                  </div>
                </div>

              </div>

              {/* Room Keycard Allocation Selector */}
              <div className="p-3.5 rounded-xl bg-[#1b050f] border border-[#d4af37]/40 space-y-2">
                <label className="block text-xs uppercase tracking-wider text-[#f3e5ab] font-bold flex items-center justify-between">
                  <span>Allocate Physical Suite Keycard (Room Number)</span>
                  <span className="text-[10px] text-gray-400 font-normal">Wing: {bookingWingName}</span>
                </label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <select
                      value={selectedRoomNumber}
                      onChange={(e) => setSelectedRoomNumber(e.target.value)}
                      className={`w-full bg-black/70 border rounded-xl px-3 py-2.5 text-white font-mono text-xs focus:outline-none ${
                        hasSelectedRateMismatch
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/20 focus:border-[#d4af37]'
                      }`}
                    >
                      <option value="">-- Choose Keycard Suite --</option>
                      {matchingRooms.length > 0 && (
                        <optgroup label={`Matching: ${searchedBooking.roomName || bookedRoomType} (₦${bookedNightlyRate.toLocaleString()}/nt)`}>
                          {matchingRooms.map(r => (
                            <option key={r.roomNumber} value={r.roomNumber}>
                              Room #{r.roomNumber} - {r.name} • ₦{Number(r.price || 0).toLocaleString()} ({r.status.toUpperCase()})
                            </option>
                          ))}
                        </optgroup>
                      )}
                      {otherRooms.length > 0 && (
                        <optgroup label="Other Categories (Different Rate — Approval Required)">
                          {otherRooms.map(r => (
                            <option key={r.roomNumber} value={r.roomNumber}>
                              Room #{r.roomNumber} - {r.name} • ₦{Number(r.price || 0).toLocaleString()} ({r.status.toUpperCase()})
                            </option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                  </div>

                  <div className="flex items-center text-xs text-gray-300 px-2">
                    {selectedRoomNumber ? (
                      hasSelectedRateMismatch ? (
                        <span className="text-rose-300 flex items-center gap-1 font-mono text-[11px]">
                          <AlertCircle size={14} className="text-rose-400 shrink-0" />
                          <span>Rate mismatch! #{selectedRoomNumber} is ₦{Number(selectedRoomObj?.price || 0).toLocaleString()}/nt</span>
                        </span>
                      ) : (
                        <span className="text-emerald-300 flex items-center gap-1 font-mono">
                          <Check size={14} className="text-emerald-400" />
                          Keycard RFID programmed for <strong>Room #{selectedRoomNumber}</strong>
                        </span>
                      )
                    ) : (
                      <span className="text-amber-300 text-[11px]">
                        {matchingRooms.some(r => r.status === 'available')
                          ? 'Please select a matching room number'
                          : `No vacant ${searchedBooking.roomName || 'matching'} room available`}
                      </span>
                    )}
                  </div>
                </div>

                {hasSelectedRateMismatch && (
                  <div className="p-2.5 rounded-xl bg-rose-950/70 border border-rose-500/50 text-rose-200 text-xs flex items-start gap-2">
                    <AlertCircle size={15} className="text-rose-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Rate Mismatch Warning:</strong> Guest booked <strong>{searchedBooking.roomName}</strong> (₦{bookedNightlyRate.toLocaleString()}/nt), but Room #{selectedRoomObj.roomNumber} is <strong>{selectedRoomObj.name}</strong> (₦{Number(selectedRoomObj.price || 0).toLocaleString()}/nt). Please select a room from the <em>Matching</em> group instead.
                    </span>
                  </div>
                )}

                {!selectedRoomNumber && bookedRoomType && !matchingRooms.some(r => r.status === 'available') && (
                  <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/50 text-amber-200 text-xs flex items-start gap-2">
                    <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      All <strong>{searchedBooking.roomName || bookedRoomType}</strong> rooms (₦{bookedNightlyRate.toLocaleString()}/nt) are currently unavailable. The system intentionally did <strong>not</strong> auto-assign a higher-priced room.
                    </span>
                  </div>
                )}
              </div>

              {/* Primary Check-In Button or Expired Notice */}
              {['Checked Out', 'Completed'].includes(searchedBooking.status) ? (
                <div className="w-full py-3.5 rounded-xl bg-rose-950/60 border-2 border-rose-500 text-rose-200 font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 text-center shadow-lg">
                  <AlertCircle size={18} className="text-rose-400" />
                  <span>This Booking Code Has Expired (Already Checked Out)</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmCheckIn}
                  className="w-full py-3.5 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-2xl transition-all cursor-pointer active:scale-[0.99] hover:brightness-110"
                  style={{
                    background: isIdVerified
                      ? 'linear-gradient(135deg, #059669 0%, #10b981 50%, #047857 100%)'
                      : 'linear-gradient(135deg, #854d0e 0%, #ca8a04 50%, #a16207 100%)',
                    color: '#ffffff',
                    border: isIdVerified ? '2px solid #a7f3d0' : '2px solid #fde047',
                    boxShadow: isIdVerified
                      ? '0 6px 20px rgba(16, 185, 129, 0.45)'
                      : '0 6px 20px rgba(202, 138, 4, 0.35)',
                    fontWeight: '900',
                    letterSpacing: '0.04em'
                  }}
                >
                  <CheckCircle2 size={18} className="stroke-[2.5]" />
                  <span>
                    {isIdVerified
                      ? 'Confirm Booking Code & Check In Guest'
                      : 'Confirm Customer Name & Complete Check-In'}
                  </span>
                </button>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
