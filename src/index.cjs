'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestHousingBundle: { path: "/rest/req_housing_bundle", method: "POST" },
	getHousingBundle: { path: "/rest/get_housing_bundle", method: "POST" },
	requestHousingLoanStage: { path: "/rest/req_housing_loan_stage", method: "POST" },
	getHousingLoanStage: { path: "/rest/get_housing_loan_stage", method: "POST" },
	requestHousingPensionBalance: { path: "/rest/req_housing_pension_balance", method: "POST" },
	getHousingPensionBalance: { path: "/rest/get_housing_pension_balance", method: "POST" },
	requestHousingRefundBalance: { path: "/rest/req_housing_refund_balance", method: "POST" },
	getHousingRefundBalance: { path: "/rest/get_housing_refund_balance", method: "POST" },
	requestMortgageApplication: { path: "/rest/req_mortgage_application", method: "POST" },
	getMortgageApplication: { path: "/rest/get_mortgage_application", method: "POST" },
	requestMortgageLoan: { path: "/rest/req_mortgage_loan", method: "POST" },
	getMortgageLoan: { path: "/rest/get_mortgage_loan", method: "POST" },
};

/** 주택금융 통합 조회 요청 */
function requestHousingBundle(input, options) {
	return request(OPS.requestHousingBundle, input, options);
}

/** 주택금융 통합 결과 조회 */
function getHousingBundle(input, options) {
	return request(OPS.getHousingBundle, input, options);
}

/** 주택금융 대출진행단계 조회 요청 */
function requestHousingLoanStage(input, options) {
	return request(OPS.requestHousingLoanStage, input, options);
}

/** 주택금융 대출진행단계 결과 조회 */
function getHousingLoanStage(input, options) {
	return request(OPS.getHousingLoanStage, input, options);
}

/** 주택연금 보증잔액 조회 요청 */
function requestHousingPensionBalance(input, options) {
	return request(OPS.requestHousingPensionBalance, input, options);
}

/** 주택연금 보증잔액 결과 조회 */
function getHousingPensionBalance(input, options) {
	return request(OPS.getHousingPensionBalance, input, options);
}

/** 주택자금대출 보증료 미환급금 조회 요청 */
function requestHousingRefundBalance(input, options) {
	return request(OPS.requestHousingRefundBalance, input, options);
}

/** 주택자금대출 보증료 미환급금 결과 조회 */
function getHousingRefundBalance(input, options) {
	return request(OPS.getHousingRefundBalance, input, options);
}

/** 모기지론 신청결과 조회 요청 */
function requestMortgageApplication(input, options) {
	return request(OPS.requestMortgageApplication, input, options);
}

/** 모기지론 신청결과 결과 조회 */
function getMortgageApplication(input, options) {
	return request(OPS.getMortgageApplication, input, options);
}

/** 주택담보대출 조회 요청 */
function requestMortgageLoan(input, options) {
	return request(OPS.requestMortgageLoan, input, options);
}

/** 주택담보대출 결과 조회 */
function getMortgageLoan(input, options) {
	return request(OPS.getMortgageLoan, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForHousingBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getHousingBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForHousingLoanStage(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getHousingLoanStage({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForHousingPensionBalance(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getHousingPensionBalance({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForHousingRefundBalance(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getHousingRefundBalance({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForMortgageApplication(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getMortgageApplication({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForMortgageLoan(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getMortgageLoan({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestHousingBundle: bind(requestHousingBundle),
		getHousingBundle: bind(getHousingBundle),
		requestHousingLoanStage: bind(requestHousingLoanStage),
		getHousingLoanStage: bind(getHousingLoanStage),
		requestHousingPensionBalance: bind(requestHousingPensionBalance),
		getHousingPensionBalance: bind(getHousingPensionBalance),
		requestHousingRefundBalance: bind(requestHousingRefundBalance),
		getHousingRefundBalance: bind(getHousingRefundBalance),
		requestMortgageApplication: bind(requestMortgageApplication),
		getMortgageApplication: bind(getMortgageApplication),
		requestMortgageLoan: bind(requestMortgageLoan),
		getMortgageLoan: bind(getMortgageLoan),
		waitForHousingBundle: function (id, options) { return waitForHousingBundle(id, Object.assign({}, base, options)); },
		waitForHousingLoanStage: function (id, options) { return waitForHousingLoanStage(id, Object.assign({}, base, options)); },
		waitForHousingPensionBalance: function (id, options) { return waitForHousingPensionBalance(id, Object.assign({}, base, options)); },
		waitForHousingRefundBalance: function (id, options) { return waitForHousingRefundBalance(id, Object.assign({}, base, options)); },
		waitForMortgageApplication: function (id, options) { return waitForMortgageApplication(id, Object.assign({}, base, options)); },
		waitForMortgageLoan: function (id, options) { return waitForMortgageLoan(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestHousingBundle;
module.exports.default = requestHousingBundle;
Object.assign(module.exports, { requestHousingBundle, getHousingBundle, requestHousingLoanStage, getHousingLoanStage, requestHousingPensionBalance, getHousingPensionBalance, requestHousingRefundBalance, getHousingRefundBalance, requestMortgageApplication, getMortgageApplication, requestMortgageLoan, getMortgageLoan, waitForHousingBundle, waitForHousingLoanStage, waitForHousingPensionBalance, waitForHousingRefundBalance, waitForMortgageApplication, waitForMortgageLoan, createClient, ApickError });
