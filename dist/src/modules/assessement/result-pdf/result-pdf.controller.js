"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResultPdfController = void 0;
const result_pdf_service_1 = require("./result-pdf.service");
const async_handler_1 = require("../../../common/async.handler");
function extractDateOptions(req) {
    const pickDate = (val) => {
        if (typeof val !== "string")
            return undefined;
        const trimmed = val.trim();
        return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : undefined;
    };
    return {
        date: pickDate(req.query.date),
        start_date: pickDate(req.query.start_date),
        end_date: pickDate(req.query.end_date),
    };
}
class ResultPdfController {
}
exports.ResultPdfController = ResultPdfController;
_a = ResultPdfController;
ResultPdfController.generateApl02 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateApl02(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-APL-02.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateIA01 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateIA01(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-IA-01.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateAPL01 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateAPL01(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-APL-01.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateAK01 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateAK01(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-AK-01.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateAK02 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateAK02(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-AK-02.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateIA02 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateIA02(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-IA-02.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateIA03 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateIA03(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-IA-03.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateIA05 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateIA05(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-IA-05.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateAK03 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateAK03(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-AK-03.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
ResultPdfController.generateAK05 = (0, async_handler_1.asyncHandler)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const resultId = Number(req.params.resultId);
    const { pdfBytes, assesseeName } = yield result_pdf_service_1.ResultPdfService.generateAK05(resultId, extractDateOptions(req));
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${assesseeName}-AK-05.pdf"`);
    res.send(Buffer.from(pdfBytes));
}));
