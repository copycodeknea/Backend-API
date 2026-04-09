<?php

namespace App\Http\Controllers;

use App\Models\Laptop;
use App\Models\MobileAccessory;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Cell\Coordinate;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ExportController extends Controller
{
    private function setCellByCol($sheet, int $col, int $row, $value): void
    {
        $sheet->getCell(Coordinate::stringFromColumnIndex($col) . $row)->setValue($value);
    }

    public function laptops(): StreamedResponse
    {
        $laptops = Laptop::where('is_archived', false)->get();

        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();
        $sheet->setTitle('Laptops');

        // Header row
        $headers = ['#', 'Title', 'Brand', 'SKU', 'Price ($)', 'Stock', 'Rating', 'Status', 'Discount %', 'Warranty', 'Shipping', 'Return Policy'];
        foreach ($headers as $col => $header) {
            $this->setCellByCol($sheet, $col + 1, 1, $header);
        }

        // Style header
        $headerRange = 'A1:L1';
        $sheet->getStyle($headerRange)->applyFromArray([
            'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF'], 'size' => 11],
            'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => '003461']],
            'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER, 'vertical' => Alignment::VERTICAL_CENTER],
            'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['rgb' => 'CCCCCC']]],
        ]);
        $sheet->getRowDimension(1)->setRowHeight(28);

        // Data rows
        foreach ($laptops as $idx => $laptop) {
            $row = $idx + 2;
            $this->setCellByCol($sheet, 1, $row, $idx + 1);
            $this->setCellByCol($sheet, 2, $row, $laptop->title);
            $this->setCellByCol($sheet, 3, $row, $laptop->brand);
            $this->setCellByCol($sheet, 4, $row, $laptop->sku);
            $this->setCellByCol($sheet, 5, $row, $laptop->price);
            $this->setCellByCol($sheet, 6, $row, $laptop->stock);
            $this->setCellByCol($sheet, 7, $row, $laptop->rating);
            $this->setCellByCol($sheet, 8, $row, $laptop->availability_status);
            $this->setCellByCol($sheet, 9, $row, $laptop->discount_percentage);
            $this->setCellByCol($sheet, 10, $row, $laptop->warranty_information);
            $this->setCellByCol($sheet, 11, $row, $laptop->shipping_information);
            $this->setCellByCol($sheet, 12, $row, $laptop->return_policy);

            // Zebra striping
            if ($idx % 2 === 0) {
                $sheet->getStyle("A{$row}:L{$row}")->getFill()
                    ->setFillType(Fill::FILL_SOLID)
                    ->getStartColor()->setRGB('F0F4F8');
            }
        }

        // Auto-size columns
        foreach (range('A', 'L') as $col) {
            $sheet->getColumnDimension($col)->setAutoSize(true);
        }

        // Data borders
        $lastRow = $laptops->count() + 1;
        if ($lastRow > 1) {
            $sheet->getStyle("A2:L{$lastRow}")->applyFromArray([
                'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['rgb' => 'E5E7EB']]],
            ]);
        }

        return $this->download($spreadsheet, 'laptops-catalog.xlsx');
    }

    public function accessories(): StreamedResponse
    {
        $accessories = MobileAccessory::where('is_archived', false)->get();

        $spreadsheet = new Spreadsheet();
        $sheet = $spreadsheet->getActiveSheet();
        $sheet->setTitle('Accessories');

        $headers = ['#', 'Title', 'Brand', 'SKU', 'Price ($)', 'Stock', 'Rating', 'Status', 'Discount %', 'Tags', 'Warranty', 'Shipping', 'Return Policy'];
        foreach ($headers as $col => $header) {
            $this->setCellByCol($sheet, $col + 1, 1, $header);
        }

        $headerRange = 'A1:M1';
        $sheet->getStyle($headerRange)->applyFromArray([
            'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF'], 'size' => 11],
            'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => '003461']],
            'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER, 'vertical' => Alignment::VERTICAL_CENTER],
            'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['rgb' => 'CCCCCC']]],
        ]);
        $sheet->getRowDimension(1)->setRowHeight(28);

        foreach ($accessories as $idx => $acc) {
            $row = $idx + 2;
            $this->setCellByCol($sheet, 1, $row, $idx + 1);
            $this->setCellByCol($sheet, 2, $row, $acc->title);
            $this->setCellByCol($sheet, 3, $row, $acc->brand);
            $this->setCellByCol($sheet, 4, $row, $acc->sku);
            $this->setCellByCol($sheet, 5, $row, $acc->price);
            $this->setCellByCol($sheet, 6, $row, $acc->stock);
            $this->setCellByCol($sheet, 7, $row, $acc->rating);
            $this->setCellByCol($sheet, 8, $row, $acc->availability_status);
            $this->setCellByCol($sheet, 9, $row, $acc->discount_percentage);
            $this->setCellByCol($sheet, 10, $row, is_array($acc->tags) ? implode(', ', $acc->tags) : $acc->tags);
            $this->setCellByCol($sheet, 11, $row, $acc->warranty_information);
            $this->setCellByCol($sheet, 12, $row, $acc->shipping_information);
            $this->setCellByCol($sheet, 13, $row, $acc->return_policy);

            if ($idx % 2 === 0) {
                $sheet->getStyle("A{$row}:M{$row}")->getFill()
                    ->setFillType(Fill::FILL_SOLID)
                    ->getStartColor()->setRGB('F0F4F8');
            }
        }

        foreach (range('A', 'M') as $col) {
            $sheet->getColumnDimension($col)->setAutoSize(true);
        }

        $lastRow = $accessories->count() + 1;
        if ($lastRow > 1) {
            $sheet->getStyle("A2:M{$lastRow}")->applyFromArray([
                'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN, 'color' => ['rgb' => 'E5E7EB']]],
            ]);
        }

        return $this->download($spreadsheet, 'accessories-catalog.xlsx');
    }

    private function download(Spreadsheet $spreadsheet, string $filename): StreamedResponse
    {
        $writer = new Xlsx($spreadsheet);

        return new StreamedResponse(function () use ($writer) {
            $writer->save('php://output');
        }, 200, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
            'Cache-Control' => 'max-age=0',
        ]);
    }
}
