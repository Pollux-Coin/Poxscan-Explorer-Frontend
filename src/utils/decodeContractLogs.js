import { Buffer } from "buffer";
import { utils } from "ethers";
import bs58check from "bs58check";

/** Pollux chain prefix + EVM 20-byte body → base58 P address (matches PolluxEvmAddress.jsx). */
const BURN_SINK_EVM = "0xc94bf509a4C435aD1cF6d955662f074F65dfE366";

export const CONTRACT_EVENT_ABI = [
	"event Registered(address indexed user,uint32 userId,address indexed referrer)",
	"event Deposited(address indexed user,uint256 amount)",
	"event TopupDone(address indexed user,uint256 amount)",
	"event ROIWithdrawn(address indexed user,uint256 amount,uint256 days_)",
	"event RoiAccrualFlushed(address indexed user,uint256 grossForfeited)",
	"event RoiAccrualFlushDetail(address indexed user,uint8 reason,uint256 amount)",
	"event RoiWithdrawalBreakdown(address indexed user,uint256 gross,uint256 burn,uint256 dao,uint256 net,uint256 claimDays,uint256 trimmedLifetime,uint256 trimmedMonthly)",
	"event WorkingWithdrawalBreakdown(address indexed user,uint256 gross,uint256 burn,uint256 dao,uint256 net)",
	"event WorkingClaimCapBreakdown(address indexed user,uint256 referralRaw,uint256 rankRaw,uint256 levelRaw,uint256 paidGross,uint256 flushedByCap)",
	"event DepositBreakdown(address indexed user,uint256 gross,uint256 burn,uint256 dao,uint256 net)",
	"event TopupBreakdown(address indexed user,uint256 gross,uint256 burn,uint256 dao,uint256 net)",
	"event WorkingWithdrawn(address indexed user,uint256 total)",
	"event DAOWithdrawn(address indexed user,uint256 amount)",
	"event ReferralPaid(address indexed to,address indexed from,uint256 amount)",
	"event LevelIncomePaid(address indexed to,uint8 level,uint256 amount)",
	"event RankUnlocked(address indexed user,uint8 rank,uint256 reward)",
	"event PrincipalExited(address indexed user,uint256 returned,uint256 penalty)",
	"event RewardExited(address indexed user,uint256 payout)",
	"event DAOJoined(address indexed user)",
	"event DAORetopupDone(address indexed user,uint256 newCap)",
	"event DAOAutoExited(address indexed user,uint256 total)",
	"event UsernameSet(address indexed user,bytes32 name)",
	"event BurnSent(uint256 amount)",
	"event DAODistributed(uint256 amount,uint256 members)",
	"event DayUnitSet(uint64 seconds_)",
	"event RoiClaimDayMultSet(uint8 mult)",
	"event DirectReferralBoosterSet(bool enabled,uint64 endsAt)",
	"event BurningBoosterSet(bool enabled,uint64 endsAt)",
	"event DaoProposalCreated(uint256 indexed id,address indexed proposer,uint8 kind,uint256 param,uint32 snapshotMembers,uint64 votingEndsAt)",
	"event DaoProposalVoted(uint256 indexed id,address indexed voter,bool support,uint32 yesVotes,uint32 noVotes)",
	"event DaoProposalExecuted(uint256 indexed id,uint8 kind,uint256 param)",
	"event AprVoucherPurchased(address indexed user,uint8 tier,uint256 burnedSun,uint16 boostBps,uint64 start,uint64 end)",
];

function normalizeHex(h) {
	if (h == null || h === "") return "0x";
	const s = String(h).replace(/^0x/i, "");
	return s ? `0x${s}` : "0x";
}

function evmAddressToPolluxP(evmHex) {
	try {
		const hx = normalizeHex(evmHex).slice(2).toLowerCase();
		const last40 = hx.length >= 40 ? hx.slice(-40) : hx.padStart(40, "0");
		const payload = Buffer.from(`37${last40}`, "hex");
		return bs58check.encode(payload);
	} catch {
		return evmHex;
	}
}

/** SUN-style amounts use 6 decimals; counts, ids, timestamps do not. */
const UINT_NO_TOKEN_SCALE = new Set([
	"members",
	"userId",
	"level",
	"rank",
	"days_",
	"claimDays",
	"mult",
	"reason",
	"snapshotMembers",
	"yesVotes",
	"noVotes",
	"tier",
	"boostBps",
	"seconds_",
	"kind",
	"id",
	"endsAt",
	"start",
	"end",
	"votingEndsAt",
]);

function formatUintField(name, v) {
	if (v == null) return v;
	const isBigInt = typeof v === "bigint";
	const isBn = utils.BigNumber.isBigNumber(v);
	if (!isBigInt && !isBn) return v;
	if (name && UINT_NO_TOKEN_SCALE.has(name)) {
		const n = isBn ? v.toNumber() : Number(v);
		return Number.isSafeInteger(n) ? n : v.toString();
	}
	return parseFloat(utils.formatUnits(v, 6));
}

const SPECIAL_EVENT_FORMATTERS = {
	BurnSent: (values) => ({
		burnAddress: evmAddressToPolluxP(BURN_SINK_EVM),
		amount: values.amount,
		type: "BURN",
	}),
	DAODistributed: (values) => ({
		daoPool: true,
		amount: values.amount,
		members: values.members,
	}),
	ReferralPaid: (values) => ({
		to: values.to,
		from: values.from,
		amount: values.amount,
		type: "REFERRAL",
	}),
	DepositBreakdown: (values) => ({
		user: values.user,
		grossDeposit: values.gross,
		burnFee: values.burn,
		daoFee: values.dao,
		netDeposit: values.net,
	}),
};

let ifaceCache;
function getInterface() {
	if (!ifaceCache) ifaceCache = new utils.Interface(CONTRACT_EVENT_ABI);
	return ifaceCache;
}

function shapeValues(parsed, iface) {
	const inputs = iface.events[parsed.signature]?.inputs;
	if (!inputs) return {};

	const shaped = {};
	inputs.forEach((input, index) => {
		const name = input.name || String(index);
		let val = parsed.values[name];
		if (val == null) val = parsed.values[index];

		if (input.type === "address" && val) {
			val = evmAddressToPolluxP(val);
		} else if (input.type.includes("uint") || input.type.includes("int")) {
			val = formatUintField(input.name, val);
		} else if (input.type === "bytes32" && typeof val === "string") {
			try {
				val = utils.parseBytes32String(val);
			} catch {
				// leave raw
			}
		}

		if (input.name) shaped[input.name] = val;
	});
	return shaped;
}

/**
 * @param {Array<{ address?: string, topics?: string[], data?: string }>} logs
 */
export function decodeContractLogs(logs = []) {
	const iface = getInterface();
	if (!Array.isArray(logs)) return [];

	return logs.map((log) => {
		const raw = { ...log };
		try {
			const topics = (log.topics || []).map(normalizeHex);
			const data = normalizeHex(log.data);
			const parsed = iface.parseLog({ topics, data });

			if (!parsed) {
				return {
					unknownEvent: true,
					topic0: topics[0] || null,
					raw,
				};
			}

			let values = shapeValues(parsed, iface);
			if (SPECIAL_EVENT_FORMATTERS[parsed.name]) {
				values = SPECIAL_EVENT_FORMATTERS[parsed.name](values);
			}

			return {
				event: parsed.name,
				signature: parsed.signature,
				contract: log.address,
				values,
				raw,
			};
		} catch {
			return {
				unknownEvent: true,
				topic0: log.topics?.[0] ? normalizeHex(log.topics[0]) : null,
				raw,
			};
		}
	});
}
