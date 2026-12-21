import { test } from '@playwright/test';

test.describe.configure({ mode: 'serial' });

import './forms_test_sfa_digital.spec';
import './JUnior ISA B2U.spec';
import './MYClimateLeaderJISA.spec';
import './MyEasySelectJunior.spec';
import './ScottishFriendly.spec';
import './Select Junior ISA.spec';