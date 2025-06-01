import { useQuery, useQueryClient } from '@tanstack/react-query';

import { supabaseClient } from '~/lib/utils/supabaseClient';

const getReviewsKey = (alertId: string) => ['reviews', alertId];

export const useReviews = (alertId: string) => {
  const { data: reviews, isLoading } = useQuery({
    queryKey: getReviewsKey(alertId),
    queryFn: async () => {
      const { data = [] } = await supabaseClient
        .from('feedback')
        .select('*')
        .eq('alert_id', alertId)
        .order('created_at', {
          ascending: false,
        });

      return data;
    },
  });

  return { reviews, isLoading };
};

export const useInvalidateReviews = () => {
  const queryClient = useQueryClient();

  const invalidateReviews = (alertId: string) =>
    queryClient.invalidateQueries({ queryKey: getReviewsKey(alertId) });

  return { invalidateReviews };
};
