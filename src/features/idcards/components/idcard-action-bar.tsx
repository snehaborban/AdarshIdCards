import React from 'react';
import {
  Upload, RefreshCw, Plus, Pen, Eye, Trash2,
  CheckCircle, RotateCcw, Images, FileText,
  FileSpreadsheet, FileType2, Printer,
  TriangleAlert, Download,
} from 'lucide-react';
import { ActionBar } from '../../../components/shared/action-bar';
import { Btn, BtnGroup } from '../../../components/ui/button';
import type { IDCardStatus } from './idcard-topbar';

// ─── Divider ──────────────────────────────────────────────────────────────────

const Div = () => (
  <div className="w-px self-stretch bg-gray-200 mx-[1px] shrink-0" style={{ minHeight: 20 }} />
);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface IDCardActionBarProps {
  currentStatus?: IDCardStatus;
  isClient?:      boolean;  // client / client_staff role
  isSuperAdmin?:  boolean;

  // Permissions
  perm_bulk_upload?:    boolean;
  perm_reupload?:       boolean;
  perm_add?:            boolean;
  perm_edit?:           boolean;
  perm_info?:           boolean;
  perm_delete?:         boolean;
  perm_verify?:         boolean;
  perm_approve?:        boolean;
  perm_retrieve?:       boolean;
  perm_bulk_download?:  boolean;
  perm_delete_pool?:    boolean;
  perm_reprint_list?:   boolean;
  perm_print_list?:     boolean;

  hasSelection?: boolean;

  // Callbacks
  onUploadXlsx?:       () => void;
  onReupload?:         () => void;
  onAdd?:              () => void;
  onEdit?:             () => void;
  onView?:             () => void;
  onDelete?:           () => void;
  onVerify?:           () => void;
  onUnverify?:         () => void;
  onApprove?:          () => void;
  onDisapprove?:       () => void;
  onRetrieve?:         () => void;
  onDownloadImages?:   () => void;
  onDownloadWord?:     () => void;
  onDownloadExcel?:    () => void;
  onDownloadPdf?:      () => void;
  onDeletePermanent?:  () => void;
  onPrintSelected?:    () => void;
  onReprintModal?:     () => void;

  // Nav links for reprint/print flows
  reprintRequestHref?:  string;
  reprintConfirmedHref?:string;
  printGenerateHref?:   string;
  printFinalizedHref?:  string;
  reprintRequestCount?: number;
  reprintConfirmedCount?:number;
  printGenerateCount?:  number;
  printFinalizedCount?: number;
}

// ─── Download button group ────────────────────────────────────────────────────

const DownloadBtns: React.FC<{
  isClient:    boolean;
  onImages?:   () => void;
  onWord?:     () => void;
  onExcel?:    () => void;
  onPdf?:      () => void;
}> = ({ isClient, onImages, onWord, onExcel, onPdf }) => (
  <><div className="flex items-center gap-1">
    <Btn variant="purple" icon={<Images size={10}/>} onClick={onImages}>Download Images</Btn>
    {!isClient && <Btn variant="purple" icon={<FileText size={10}/>} onClick={onWord}>Download Word</Btn>}
    {!isClient && <Btn variant="purple" icon={<FileSpreadsheet size={10}/>} onClick={onExcel}>Download Excel</Btn>}
    <Btn variant="purple" icon={<FileType2 size={10}/>} onClick={onPdf}>Download PDF</Btn>
  </div></>
);

// ─── NavCount badge ───────────────────────────────────────────────────────────

const NavCountBtn: React.FC<{ label: string; href: string; count: number }> = ({ label, href, count }) => (
  <a
    href={href}
    className="inline-flex items-center gap-[5px] h-[30px] px-[9px] text-[11px]
      font-semibold bg-[#4361d8] text-white border border-[#3451c7] rounded
      hover:bg-[#3451c7] transition-colors whitespace-nowrap"
  >
    {label}
    <span className="inline-flex items-center justify-center min-w-[18px] h-[16px] px-1
      rounded text-[9px] font-bold bg-white/25 text-white">
      {count}
    </span>
  </a>
);

// ─── IDCardActionBar ──────────────────────────────────────────────────────────

export const IDCardActionBar: React.FC<IDCardActionBarProps> = ({
  currentStatus   = 'pending',
  isClient        = false,
  isSuperAdmin    = false,
  perm_bulk_upload   = true,
  perm_reupload      = true,
  perm_add           = true,
  perm_edit          = true,
  perm_info          = true,
  perm_delete        = true,
  perm_verify        = true,
  perm_approve       = true,
  perm_retrieve      = true,
  perm_bulk_download = true,
  perm_delete_pool   = false,
  perm_reprint_list  = false,
  perm_print_list    = false,
  hasSelection    = false,
  onUploadXlsx, onReupload, onAdd, onEdit, onView, onDelete,
  onVerify, onUnverify, onApprove, onDisapprove, onRetrieve,
  onDownloadImages, onDownloadWord, onDownloadExcel, onDownloadPdf,
  onDeletePermanent, onPrintSelected, onReprintModal,
  reprintRequestHref  = '#', reprintConfirmedHref = '#',
  printGenerateHref   = '#', printFinalizedHref   = '#',
  reprintRequestCount  = 0, reprintConfirmedCount = 0,
  printGenerateCount   = 0, printFinalizedCount   = 0,
}) => {
  // ── PENDING ────────────────────────────────────────────────────────────────
  const pendingLeft = (
    <>
      {perm_bulk_upload && (
        <BtnGroup>
          <Btn variant="blue" icon={<Upload size={10}/>} onClick={onUploadXlsx}>Upload XLSX</Btn>
        </BtnGroup>
      )}
      {perm_reupload && <><Div /><Btn variant="amber" icon={<RefreshCw size={10}/>} onClick={onReupload}>Reupload Image</Btn></>}
      {(perm_add || perm_edit || perm_info || perm_delete) && (
        <>
          <Div />
          <BtnGroup>
            {perm_add    && <Btn variant="blue"    icon={<Plus   size={10}/>} onClick={onAdd}>Add</Btn>}
            {perm_edit   && <Btn variant="neutral" className="!bg-gray-300" icon={<Pen    size={10}/>} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>}
            {perm_info   && <Btn variant="gray"  className="!bg-gray-300"  icon={<Eye    size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>}
            {perm_delete && <Btn variant="gray"  className="!bg-gray-300"   icon={<Trash2 size={10}/>} disabled={!hasSelection} onClick={onDelete}>Delete</Btn>}
          </BtnGroup>
        </>
      )}
      {perm_verify && <><Div /><Btn variant="gray" className="!bg-gray-300"icon={<CheckCircle size={10}/>} disabled={!hasSelection} onClick={onVerify}>Verify Selected</Btn></>}
      {perm_bulk_download && (
        <><Div /><BtnGroup><DownloadBtns isClient={isClient} onImages={onDownloadImages} onWord={onDownloadWord} onExcel={onDownloadExcel} onPdf={onDownloadPdf}/></BtnGroup></>
      )}
    </>
  );

  // ── VERIFIED ───────────────────────────────────────────────────────────────
  const verifiedLeft = (
    <BtnGroup>
      {perm_edit    && <Btn variant="neutral" icon={<Pen         size={10}/>} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>}
      {perm_info    && <Btn variant="gray"    icon={<Eye         size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>}
      {perm_verify  && <Btn variant="gray"   icon={<RotateCcw   size={10}/>} disabled={!hasSelection} onClick={onUnverify}>Unverified</Btn>}
      {perm_approve && <Btn variant="gray"   icon={<CheckCircle size={10}/>} disabled={!hasSelection} onClick={onApprove}>Approve Selected</Btn>}
      {perm_reupload && <Btn variant="amber"  icon={<RefreshCw   size={10}/>} onClick={onReupload}>Reupload Image</Btn>}
      {perm_bulk_download && (
        <><Div /><DownloadBtns isClient={isClient} onImages={onDownloadImages} onWord={onDownloadWord} onExcel={onDownloadExcel} onPdf={onDownloadPdf}/></>
      )}
    </BtnGroup>
    
  );

  // ── APPROVED ───────────────────────────────────────────────────────────────
  const approvedLeft = (
    <BtnGroup>
      {perm_info && <Btn variant="gray" icon={<Eye size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>}
      {!isClient && perm_edit    && <Btn variant="neutral" icon={<Pen size={10}/>} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>}
      {!isClient && perm_approve && <Btn variant="gray" icon={<RotateCcw size={10}/>} disabled={!hasSelection} onClick={onDisapprove}>Disapprove Selected</Btn>}
      {!isClient && perm_reupload && <Btn variant="amber" icon={<RefreshCw size={10}/>} onClick={onReupload}>Reupload Image</Btn>}
      {perm_bulk_download && <><Div /><DownloadBtns isClient={isClient} onImages={onDownloadImages} onWord={onDownloadWord} onExcel={onDownloadExcel} onPdf={onDownloadPdf}/></>}
    </BtnGroup>
  );

  const approvedRight = !isClient ? (
    <>
      <Btn variant="warning" icon={<Printer size={10}/>} disabled={!hasSelection} onClick={onPrintSelected}>Print Selected</Btn>
      {perm_print_list && (
        <>
          <NavCountBtn label="Generate List" href={printGenerateHref} count={printGenerateCount} />
          <NavCountBtn label="Finalized List" href={printFinalizedHref} count={printFinalizedCount} />
        </>
      )}
    </>
  ) : null;

  // ── DOWNLOAD ───────────────────────────────────────────────────────────────
  const downloadLeft = (
    <BtnGroup>
      {perm_info     && <Btn variant="gray"    icon={<Eye       size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>}
      {!isClient && perm_edit     && <Btn variant="neutral" icon={<Pen       size={10}/>} disabled={!hasSelection} onClick={onEdit}>Edit</Btn>}
      {!isClient && perm_retrieve && <Btn variant="gray"   icon={<RotateCcw size={10}/>} disabled={!hasSelection} onClick={onRetrieve}>Retrieve</Btn>}
      {!isClient && perm_reupload && <Btn variant="amber"   icon={<RefreshCw size={10}/>} onClick={onReupload}>Reupload Image</Btn>}
      {perm_bulk_download && <><Div /><DownloadBtns isClient={isClient} onImages={onDownloadImages} onWord={onDownloadWord} onExcel={onDownloadExcel} onPdf={onDownloadPdf}/></>}
    </BtnGroup>
  );

  const downloadRight = perm_reprint_list ? (
    <>
      <Btn variant="blue" icon={<RefreshCw size={10}/>} onClick={onReprintModal}>Reprint</Btn>
      <NavCountBtn label="Request List"   href={reprintRequestHref}   count={reprintRequestCount} />
      <NavCountBtn label="Confirmed List" href={reprintConfirmedHref} count={reprintConfirmedCount} />
    </>
  ) : null;

  // ── POOL ───────────────────────────────────────────────────────────────────
  const poolLeft = (
    <BtnGroup>
      {perm_info     && <Btn variant="gray"  icon={<Eye       size={10}/>} disabled={!hasSelection} onClick={onView}>View</Btn>}
      {perm_retrieve && <Btn variant="gray" icon={<RotateCcw size={10}/>} disabled={!hasSelection} onClick={onRetrieve}>Retrieve</Btn>}
      {perm_reupload && <Btn variant="amber" icon={<RefreshCw size={10}/>} onClick={onReupload}>Reupload Image</Btn>}
      {perm_bulk_download && <><Div /><DownloadBtns isClient={isClient} onImages={onDownloadImages} onWord={onDownloadWord} onExcel={onDownloadExcel} onPdf={onDownloadPdf}/></>}
    </BtnGroup>
  );

  const poolRight = perm_delete_pool ? (
    <Btn variant="dangerZone" icon={<TriangleAlert size={10}/>} disabled={!hasSelection} onClick={onDeletePermanent}>
      Delete Permanent
    </Btn>
  ) : null;

  // ── Compose ────────────────────────────────────────────────────────────────
  const leftMap: Record<IDCardStatus, React.ReactNode> = {
    pending:  pendingLeft,
    verified: verifiedLeft,
    approved: approvedLeft,
    download: downloadLeft,
    pool:     poolLeft,
  };
  const rightMap: Record<IDCardStatus, React.ReactNode> = {
    pending:  null,
    verified: null,
    approved: approvedRight,
    download: downloadRight,
    pool:     poolRight,
  };

  return (
    <ActionBar
      left={leftMap[currentStatus]}
      right={rightMap[currentStatus]}
    />
  );
};