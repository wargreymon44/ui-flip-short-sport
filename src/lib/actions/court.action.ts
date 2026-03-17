'use server';

import { redirect } from 'next/navigation';
import { authService } from '../api/auth/auth.service';

import { ActionResult } from './action.type';
import { formatActionError } from './action.utility';
import { CourtInput } from '../schemas/court.schema';


export const court = async (input: CourtInput): Promise<ActionResult> => {
  try {
    await authService.(input);
  } catch (error) {
    console.log('error', error);
    return formatActionError(error);
  }
  redirect('/');
};