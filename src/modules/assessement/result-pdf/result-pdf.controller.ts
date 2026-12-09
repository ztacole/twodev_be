import { ResultPdfService, PdfDateOptions } from "./result-pdf.service";
import { Request, Response } from "express";
import { asyncHandler } from "../../../common/async.handler";

function extractDateOptions(req: Request): PdfDateOptions {
    const pickDate = (val: unknown): string | undefined => {
        if (typeof val !== "string") return undefined;
        const trimmed = val.trim();
        return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : undefined;
    };

    return {
        date: pickDate(req.query.date),
        start_date: pickDate(req.query.start_date),
        end_date: pickDate(req.query.end_date),
    };
}

export class ResultPdfController {
    static generateApl02 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);
        const { pdfBytes, assesseeName } = await ResultPdfService.generateApl02(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-APL-02.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateIA01 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateIA01(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-IA-01.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateAPL01 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateAPL01(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-APL-01.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    });
    
    static generateAK01 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateAK01(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-AK-01.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })
    
    static generateAK02 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateAK02(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-AK-02.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateIA02 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateIA02(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-IA-02.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateIA03 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateIA03(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-IA-03.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateIA05 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateIA05(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-IA-05.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateAK03 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateAK03(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-AK-03.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })

    static generateAK05 = asyncHandler(async (req: Request, res: Response) => {
        const resultId = Number(req.params.resultId);

        const { pdfBytes, assesseeName } = await ResultPdfService.generateAK05(resultId, extractDateOptions(req));
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${assesseeName}-AK-05.pdf"`
        );
        res.send(Buffer.from(pdfBytes));
    })
}
