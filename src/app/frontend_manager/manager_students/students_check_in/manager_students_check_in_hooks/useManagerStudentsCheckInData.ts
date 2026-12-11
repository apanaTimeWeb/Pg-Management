'use client';
import { useState, useEffect } from 'react';
import { managerCheckinApi } from '../manager_students_check_in_api/ManagerStudentsCheckInApi';
import { managerEnquiriesApi } from '@/app/frontend_manager/manager_lib/manager_api/managerEnquiries';
import type { ManagerCheckinVacantBed, ManagerCheckinEnquiry } from '../manager_students_check_in_types/ManagerStudentsCheckInTypes';

// Existing local data sources; no HTTP contract or route activation.
export function useManagerStudentsCheckInData(selectedPropertyId: string | null, step: number, enquiryId: string, formDataRoomBedId: string, compatibility: unknown) {
  const [bedState, setBedState] = useState<{ propertyId: string; beds: ManagerCheckinVacantBed[] } | null>(null);
  const [enquiryState, setEnquiryState] = useState<ManagerCheckinEnquiry | null>(null);
  const [compatibilityScore, setCompatibilityScore] = useState<number | null>(null);
  const vacantBeds = bedState?.propertyId === selectedPropertyId ? bedState.beds : EMPTY_BEDS;
  const enquiryData = enquiryState?.propertyId === selectedPropertyId && enquiryState?.id === enquiryId ? enquiryState : null;
  useEffect(() => {
    const enq = enquiryId && selectedPropertyId ? managerEnquiriesApi.getById(enquiryId) : null;
    setEnquiryState(enq && !enq.isDeleted && enq.propertyId === selectedPropertyId ? enq : null);
  }, [enquiryId, selectedPropertyId]);
  useEffect(() => {
    if (step === 4 && selectedPropertyId) setBedState({ propertyId: selectedPropertyId, beds: managerCheckinApi.getVacantBeds(selectedPropertyId) });
  }, [step, selectedPropertyId]);
  useEffect(() => {
    const bed = step === 5 ? vacantBeds.find(b => b.id === formDataRoomBedId) : undefined;
    setCompatibilityScore(bed ? managerCheckinApi.getCompatibilityScore(bed.roomId, null, compatibility) : null);
  }, [step, formDataRoomBedId, compatibility, vacantBeds]);
  return { vacantBeds, compatibilityScore, enquiryData };
}
const EMPTY_BEDS: ManagerCheckinVacantBed[] = [];
