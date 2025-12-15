import { reactive } from 'vue';

/**
 * 비동기 작업의 로딩/에러 상태를 관리하는 Composable
 * 
 * 중복되는 try-catch-finally 패턴을 제거하고
 * 일관된 에러 처리 로직을 제공합니다.
 * 
 * @returns {Object} state와 execute 함수
 * 
 * @example
 * const { state, execute } = useAsyncState();
 * 
 * const fetchData = async () => {
 *   return await execute(async () => {
 *     const response = await api.getData();
 *     return response.data;
 *   });
 * };
 */
export function useAsyncState() {
  // 로딩 및 에러 상태 관리
  const state = reactive({
    loading: false,  // 로딩 중 여부
    error: null,     // 에러 메시지
  });

  /**
   * 비동기 함수를 실행하고 상태를 자동으로 관리
   * 
   * @param {Function} asyncFn - 실행할 비동기 함수
   * @param {string} errorMessage - 에러 발생 시 표시할 메시지 (선택)
   * @returns {Promise} 비동기 함수의 실행 결과
   */
  const execute = async (asyncFn, errorMessage = '작업을 처리하는데 실패했습니다.') => {
    state.loading = true;
    state.error = null;
    
    try {
      const result = await asyncFn();
      return result;
    } catch (error) {
      // 에러 메시지 설정
      state.error = errorMessage;
      console.error('비동기 작업 에러:', error);
      throw error;
    } finally {
      // 로딩 상태 종료
      state.loading = false;
    }
  };

  return {
    state,
    execute,
  };
}
