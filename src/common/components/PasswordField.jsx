import { useState } from 'react';
import { TextField, IconButton, InputAdornment } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useTranslation } from './LocalizationProvider';
import en from '../../resources/l10n/en.json';

const PasswordField = ({ slotProps, showStrengthHint, helperText, ...others }) => {
  const [showPassword, setShowPassword] = useState(false);
  const t = useTranslation();

  return (
    <TextField
      {...others}
      helperText={
        showStrengthHint ? (t('userPasswordStrength') ?? en.userPasswordStrength) : helperText
      }
      type={showPassword ? 'text' : 'password'}
      slotProps={{
        ...slotProps,
        input: {
          ...slotProps?.input,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  );
};

export default PasswordField;
