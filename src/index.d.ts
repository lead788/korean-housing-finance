export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestHousingBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주택금융 통합 조회 요청 */
export function requestHousingBundle(input: RequestHousingBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetHousingBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주택금융 통합 결과 조회 */
export function getHousingBundle(input: GetHousingBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestHousingLoanStageInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주택금융 대출진행단계 조회 요청 */
export function requestHousingLoanStage(input: RequestHousingLoanStageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetHousingLoanStageInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주택금융 대출진행단계 결과 조회 */
export function getHousingLoanStage(input: GetHousingLoanStageInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestHousingPensionBalanceInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주택연금 보증잔액 조회 요청 */
export function requestHousingPensionBalance(input: RequestHousingPensionBalanceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetHousingPensionBalanceInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주택연금 보증잔액 결과 조회 */
export function getHousingPensionBalance(input: GetHousingPensionBalanceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestHousingRefundBalanceInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주택자금대출 보증료 미환급금 조회 요청 */
export function requestHousingRefundBalance(input: RequestHousingRefundBalanceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetHousingRefundBalanceInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주택자금대출 보증료 미환급금 결과 조회 */
export function getHousingRefundBalance(input: GetHousingRefundBalanceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestMortgageApplicationInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 모기지론 신청결과 조회 요청 */
export function requestMortgageApplication(input: RequestMortgageApplicationInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetMortgageApplicationInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 모기지론 신청결과 결과 조회 */
export function getMortgageApplication(input: GetMortgageApplicationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestMortgageLoanInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 주택담보대출 조회 요청 */
export function requestMortgageLoan(input: RequestMortgageLoanInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetMortgageLoanInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 주택담보대출 결과 조회 */
export function getMortgageLoan(input: GetMortgageLoanInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForHousingBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForHousingLoanStage(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForHousingPensionBalance(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForHousingRefundBalance(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForMortgageApplication(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForMortgageLoan(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestHousingBundle(input: RequestHousingBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getHousingBundle(input: GetHousingBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestHousingLoanStage(input: RequestHousingLoanStageInput, options?: ApickOptions): Promise<ApickResponse>;
	getHousingLoanStage(input: GetHousingLoanStageInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestHousingPensionBalance(input: RequestHousingPensionBalanceInput, options?: ApickOptions): Promise<ApickResponse>;
	getHousingPensionBalance(input: GetHousingPensionBalanceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestHousingRefundBalance(input: RequestHousingRefundBalanceInput, options?: ApickOptions): Promise<ApickResponse>;
	getHousingRefundBalance(input: GetHousingRefundBalanceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestMortgageApplication(input: RequestMortgageApplicationInput, options?: ApickOptions): Promise<ApickResponse>;
	getMortgageApplication(input: GetMortgageApplicationInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestMortgageLoan(input: RequestMortgageLoanInput, options?: ApickOptions): Promise<ApickResponse>;
	getMortgageLoan(input: GetMortgageLoanInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForHousingBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForHousingLoanStage(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForHousingPensionBalance(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForHousingRefundBalance(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForMortgageApplication(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForMortgageLoan(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestHousingBundle;
export default main;
