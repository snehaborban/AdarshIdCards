/**
 * IDCardGroupActionBarRight — templates-partials-idcard-group-actionbarright.html
 * Right-side action for the ID Card Group page.
 * Single button: "Create with XLSX" (super_admin or admin_staff with add perm)
 */
import React from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { Btn, BtnGroup } from '../../../components/ui/button';

export interface IDCardGroupActionBarRightProps {
  show?: boolean;   // permission gate
  onClick?: () => void;
}

export const IDCardGroupActionBarRight: React.FC<IDCardGroupActionBarRightProps> = ({
  show = true,
  onClick,
}) => {
  if (!show) return null;
  return (
    <BtnGroup>
      <Btn
        variant="success"
        icon={<FileSpreadsheet size={10} />}
        onClick={onClick}
        title="Create table directly from an XLSX file"
      >
        Create with XLSX
      </Btn>
    </BtnGroup>
  );
};