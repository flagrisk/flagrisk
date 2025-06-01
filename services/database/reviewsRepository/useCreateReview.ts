import { useMutation } from '@tanstack/react-query';

import { useInvalidateReviews } from './useReviews';

import { TablesInsert } from '~/lib/database.types';
import { supabaseClient } from '~/lib/utils/supabaseClient';

export const useCreateReview = () => {
  const { invalidateReviews } = useInvalidateReviews();

  const { mutate: createReview, isPending } = useMutation({
    mutationFn: async (review: TablesInsert<'feedback'>) => {
      const response = await supabaseClient.from('feedback').insert(review).select();
      return response.data;
    },
    onSuccess: (_, review) => {
      invalidateReviews(review.alert_id);
    },
  });

  return { createReview, isPending };
};
