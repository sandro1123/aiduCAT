import { describe, expect, it } from 'vitest';
import { agentKindFromString } from '../../../src/config/profile-store';
import { createBootstrapProfileConfig } from '../../../src/cli/profile-bootstrap';

describe('pi agent kind on profile create', () => {
  it('accepts pi (and still rejects unknown kinds)', () => {
    expect(agentKindFromString('pi')).toBe('pi');
    expect(agentKindFromString(undefined)).toBeUndefined();
    expect(() => agentKindFromString('nope')).toThrow(/unsupported agent/);
  });

  it('bootstraps a pi config block with the binary path', async () => {
    const prev = process.env.LARK_CHANNEL_PI_BIN;
    process.env.LARK_CHANNEL_PI_BIN = '/opt/pi/bin/pi';
    try {
      const profile = await createBootstrapProfileConfig({
        agentKind: 'pi',
        accounts: { app: { id: 'cli_test', secret: 'test-secret', tenant: 'feishu' } },
      });
      expect(profile.agentKind).toBe('pi');
      expect(profile.pi?.binaryPath).toBe('/opt/pi/bin/pi');
    } finally {
      if (prev === undefined) delete process.env.LARK_CHANNEL_PI_BIN;
      else process.env.LARK_CHANNEL_PI_BIN = prev;
    }
  });
});
