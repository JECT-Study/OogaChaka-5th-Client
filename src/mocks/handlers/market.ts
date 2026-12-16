import { http, HttpResponse } from 'msw';
import {
  MARKET_CONSTRAINTS,
  type CreateMarketItemRequest,
  type MarketItem,
  type MarketOrder,
  type MarketOrderFulfillment,
  type MarketOrderStatus,
  type MarketPurchase,
  type UpdateMarketItemRequest,
} from '@/types/market/types';

let nextItemId = 14;
let nextOrderId = 701;
let childPoints = 400;
// TODO: 로그인 연동 전까지 구매 자녀를 고정값으로 둔다
const MOCK_CHILD_ID = 11;
const MOCK_PARENT_ID = 21;
// 지급 처리한 부모 ID (목록 응답에는 포함되지 않음)
const orderFulfilledBy = new Map<number, number>();

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// 보상 상품 주문 이력 (GET /api/v1/market/orders)
const orders: MarketOrder[] = [
  {
    orderId: 700,
    itemId: 6,
    buyerId: MOCK_CHILD_ID,
    productName: '떡볶이 쿠폰',
    productImageUrl: '/images/market-reward.png?item=6',
    spentPoints: 500,
    status: 'PENDING',
    purchaseMessage: '꾸준히 해내서 멋져!',
    purchasedAt: '2026-10-25T10:00:00Z',
    fulfilledAt: null,
  },
  {
    orderId: 699,
    itemId: 4,
    buyerId: MOCK_CHILD_ID,
    productName: '용돈 5,000원 쿠폰',
    productImageUrl: '/images/market-reward.png?item=4',
    spentPoints: 400,
    status: 'FULFILLED',
    purchaseMessage: '열심히 모았구나!',
    purchasedAt: '2026-10-24T10:00:00Z',
    fulfilledAt: '2026-10-24T12:00:00Z',
  },
  {
    orderId: 698,
    itemId: 3,
    buyerId: MOCK_CHILD_ID,
    productName: '아이스크림 쿠폰',
    productImageUrl: '/images/market-reward.png?item=3',
    spentPoints: 300,
    status: 'FULFILLED',
    purchaseMessage: null,
    purchasedAt: '2026-10-23T10:00:00Z',
    fulfilledAt: '2026-10-23T12:00:00Z',
  },
];
const purchaseIdempotencyMap = new Map<
  string,
  { itemId: number; expectedPrice: number; response: MarketPurchase }
>();

// 상품마다 이미지 주소가 달라야 next/image의 LCP 검사가 상품별로 동작한다.
// (같은 주소를 공유하면 아래쪽 lazy 이미지가 위쪽 eager 이미지를 덮어써 경고가 난다)
const items: MarketItem[] = [
  {
    itemId: 13,
    name: '영화관 데이트',
    description: null,
    imageUrl: '/images/market-reward.png?item=13',
    price: 2000,
    purchaseMessage: '보고 싶은 영화 골라 봐!',
    isActive: true,
    createdAt: '2026-11-05T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 12,
    name: '게임 시간 30분',
    description: null,
    imageUrl: '/images/market-reward.png?item=12',
    price: 800,
    purchaseMessage: '숙제 끝내고 신나게 하자!',
    isActive: true,
    createdAt: '2026-11-04T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 11,
    name: '치킨 파티',
    description: null,
    imageUrl: '/images/market-reward.png?item=11',
    price: 1500,
    purchaseMessage: '오늘 저녁은 치킨이다!',
    isActive: true,
    createdAt: '2026-11-03T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 10,
    name: '늦잠 자기 쿠폰',
    description: null,
    imageUrl: '/images/market-reward.png?item=10',
    price: 700,
    purchaseMessage: null,
    isActive: true,
    createdAt: '2026-11-02T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 9,
    name: '원하는 책 한 권',
    description: null,
    imageUrl: '/images/market-reward.png?item=9',
    price: 1000,
    purchaseMessage: '읽고 싶은 책 마음껏 골라!',
    isActive: true,
    createdAt: '2026-11-01T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 8,
    name: '공원 자전거 타기',
    description: null,
    imageUrl: '/images/market-reward.png?item=8',
    price: 600,
    purchaseMessage: '주말에 같이 달리자!',
    isActive: true,
    createdAt: '2026-10-31T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 7,
    name: '편의점 간식 쿠폰',
    description: null,
    imageUrl: '/images/market-reward.png?item=7',
    price: 350,
    purchaseMessage: '고생했어, 맛있는 거 먹자!',
    isActive: true,
    createdAt: '2026-10-30T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 6,
    name: '떡볶이 쿠폰',
    description: '주말에 함께 먹는 떡볶이',
    imageUrl: '/images/market-reward.png?item=6',
    price: 500,
    purchaseMessage: '꾸준히 해내서 멋져!',
    isActive: true,
    createdAt: '2026-10-29T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 5,
    name: '놀이공원 데이트',
    description: null,
    imageUrl: '/images/market-reward.png?item=5',
    price: 1200,
    purchaseMessage: '이번 주말에 같이 가자!',
    isActive: true,
    createdAt: '2026-10-28T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 4,
    name: '용돈 5,000원 쿠폰',
    description: null,
    imageUrl: '/images/market-reward.png?item=4',
    price: 400,
    purchaseMessage: '열심히 모았구나!',
    isActive: true,
    createdAt: '2026-10-27T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 3,
    name: '아이스크림 쿠폰',
    description: null,
    imageUrl: '/images/market-reward.png?item=3',
    price: 300,
    purchaseMessage: null,
    isActive: true,
    createdAt: '2026-10-26T13:00:00Z',
    updatedAt: null,
  },
  {
    itemId: 2,
    name: '보드게임 1시간',
    description: null,
    imageUrl: '/images/market-reward.png?item=2',
    price: 600,
    purchaseMessage: '같이 즐겁게 놀자!',
    isActive: true,
    createdAt: '2026-10-25T13:00:00Z',
    updatedAt: '2026-10-26T09:00:00Z',
  },
];

function problemResponse(
  pathname: string,
  status: number,
  code: string,
  title: string,
  detail: string,
) {
  return HttpResponse.json(
    { type: 'about:blank', title, status, detail, message: detail, instance: pathname, code },
    { status, headers: { 'Content-Type': 'application/problem+json' } },
  );
}

function parseItemId(raw: string | readonly string[] | undefined): number | null {
  if (typeof raw !== 'string' || !/^\d+$/.test(raw)) return null;
  const id = Number(raw);
  if (!Number.isSafeInteger(id) || id < 1) return null;
  return id;
}

async function readJsonPart<T>(entry: FormDataEntryValue | null): Promise<T | null> {
  if (!entry) return null;
  try {
    const raw = typeof entry === 'string' ? entry : await entry.text();
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function fileToDataUrl(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return `data:${file.type};base64,${base64}`;
}

function validateImageFile(pathname: string, image: FormDataEntryValue | null) {
  if (!(image instanceof File) || image.size === 0) {
    return problemResponse(
      pathname,
      400,
      'INVALID_IMAGE',
      'Bad Request',
      '이미지를 디코딩할 수 없거나 유효한 이미지가 아님',
    );
  }
  if (image.size > MARKET_CONSTRAINTS.IMAGE_MAX_BYTES) {
    return problemResponse(
      pathname,
      413,
      'IMAGE_TOO_LARGE',
      'Payload Too Large',
      '제안한 5 MiB 업로드 상한을 초과함',
    );
  }
  const accepted: readonly string[] = MARKET_CONSTRAINTS.IMAGE_ACCEPTED_MIME_TYPES;
  if (!accepted.includes(image.type)) {
    return problemResponse(
      pathname,
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      'Unsupported Media Type',
      'multipart 파트 또는 이미지 형식이 지원되지 않음',
    );
  }
  return null;
}

export const marketHandlers = [
  http.get('*/api/v1/market/items', ({ request }) => {
    const url = new URL(request.url);
    const pageValue = url.searchParams.get('page') ?? '0';
    const sizeValue = url.searchParams.get('size') ?? '20';
    const isActiveValue = url.searchParams.get('isActive') ?? 'true';
    const page = Number(pageValue);
    const size = Number(sizeValue);
    const isValidBoolean = isActiveValue === 'true' || isActiveValue === 'false';

    if (
      !/^\d+$/.test(pageValue) ||
      !/^\d+$/.test(sizeValue) ||
      !Number.isSafeInteger(page) ||
      !Number.isSafeInteger(size) ||
      size < 1 ||
      size > 100 ||
      !isValidBoolean
    ) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_QUERY_PARAMETER',
        'Bad Request',
        '페이지 범위 또는 isActive가 유효한 boolean이 아님',
      );
    }

    const isActive = isActiveValue === 'true';
    const filtered = items
      .filter((item) => item.isActive === isActive)
      .toSorted((a, b) => {
        const timeDiff = Date.parse(b.createdAt) - Date.parse(a.createdAt);
        return timeDiff !== 0 ? timeDiff : b.itemId - a.itemId;
      });

    return HttpResponse.json({
      data: {
        items: filtered.slice(page * size, (page + 1) * size),
        page,
        size,
        totalElements: filtered.length,
      },
    });
  }),

  http.get('*/api/v1/market/orders', ({ request }) => {
    const url = new URL(request.url);
    const pageValue = url.searchParams.get('page') ?? '0';
    const sizeValue = url.searchParams.get('size') ?? '20';
    const statusValue = url.searchParams.get('status');
    const page = Number(pageValue);
    const size = Number(sizeValue);
    const isValidStatus =
      statusValue === null || statusValue === 'PENDING' || statusValue === 'FULFILLED';

    if (
      !/^\d+$/.test(pageValue) ||
      !/^\d+$/.test(sizeValue) ||
      !Number.isSafeInteger(page) ||
      !Number.isSafeInteger(size) ||
      size < 1 ||
      size > 100 ||
      !isValidStatus
    ) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_QUERY_PARAMETER',
        'Bad Request',
        '페이지 범위 또는 status가 허용된 값이 아님',
      );
    }

    const status = statusValue as MarketOrderStatus | null;
    const filtered = orders
      .filter((order) => status === null || order.status === status)
      .toSorted(
        (a, b) => Date.parse(b.purchasedAt) - Date.parse(a.purchasedAt) || b.orderId - a.orderId,
      );

    return HttpResponse.json({
      data: {
        items: filtered.slice(page * size, (page + 1) * size),
        page,
        size,
        totalElements: filtered.length,
      },
    });
  }),

  http.post('*/api/v1/market/orders/:id/fulfill', ({ request, params }) => {
    const url = new URL(request.url);
    const orderId = parseItemId(params.id);
    if (orderId === null) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_ORDER_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const index = orders.findIndex((order) => order.orderId === orderId);
    if (index === -1) {
      return problemResponse(
        url.pathname,
        404,
        'MARKET_ORDER_NOT_FOUND',
        'Not Found',
        '해당 구매 이력이 없음',
      );
    }

    const current = orders[index];
    // 이미 지급된 주문은 최초 처리 결과를 그대로 200으로 돌려준다 (멱등)
    if (current.status === 'FULFILLED') {
      return HttpResponse.json({
        data: {
          orderId: current.orderId,
          status: 'FULFILLED',
          fulfilledAt: current.fulfilledAt ?? new Date().toISOString(),
          fulfilledBy: orderFulfilledBy.get(current.orderId) ?? MOCK_PARENT_ID,
        } satisfies MarketOrderFulfillment,
      });
    }

    const fulfilledAt = new Date().toISOString();
    orders[index] = { ...current, status: 'FULFILLED', fulfilledAt };
    orderFulfilledBy.set(current.orderId, MOCK_PARENT_ID);

    return HttpResponse.json({
      data: {
        orderId: current.orderId,
        status: 'FULFILLED',
        fulfilledAt,
        fulfilledBy: MOCK_PARENT_ID,
      } satisfies MarketOrderFulfillment,
    });
  }),

  http.get('*/api/v1/market/items/:id', ({ request, params }) => {
    const url = new URL(request.url);
    const itemId = parseItemId(params.id);
    if (itemId === null) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_ITEM_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const found = items.find((item) => item.itemId === itemId);
    if (!found) {
      return problemResponse(
        url.pathname,
        404,
        'MARKET_ITEM_NOT_FOUND',
        'Not Found',
        '해당 상품이 없음',
      );
    }

    return HttpResponse.json({ data: found });
  }),

  http.post('*/api/v1/market/items', async ({ request }) => {
    const url = new URL(request.url);
    if (items.length >= MARKET_CONSTRAINTS.MAX_ITEMS) {
      return problemResponse(
        url.pathname,
        400,
        'MAX_ITEMS_EXCEEDED',
        'Bad Request',
        '상품은 최대 12개까지 등록할 수 있습니다.',
      );
    }

    const formData = await request.formData();
    const payload = await readJsonPart<CreateMarketItemRequest>(formData.get('request'));
    const image = formData.get('image');

    if (!payload || !image) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_PRODUCT_REQUEST',
        'Bad Request',
        '이름·가격이 유효하지 않거나 필수 이미지/request 파트가 누락됨',
      );
    }

    const trimmedName = typeof payload.name === 'string' ? payload.name.trim() : '';
    const price = payload.price;
    const purchaseMessage = payload.purchaseMessage ?? null;

    if (
      trimmedName.length < 1 ||
      trimmedName.length > MARKET_CONSTRAINTS.NAME_MAX_LENGTH ||
      typeof price !== 'number' ||
      !Number.isInteger(price) ||
      price < MARKET_CONSTRAINTS.PRICE_MIN ||
      price > MARKET_CONSTRAINTS.PRICE_MAX ||
      (purchaseMessage !== null &&
        purchaseMessage.length > MARKET_CONSTRAINTS.PURCHASE_MESSAGE_MAX_LENGTH)
    ) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_PRODUCT_REQUEST',
        'Bad Request',
        '이름·가격이 유효하지 않거나 필수 이미지/request 파트가 누락됨',
      );
    }

    const imageError = validateImageFile(url.pathname, image);
    if (imageError) return imageError;

    const imageUrl = await fileToDataUrl(image as File);
    const created: MarketItem = {
      itemId: nextItemId++,
      name: trimmedName,
      description: payload.description ?? null,
      imageUrl,
      price,
      purchaseMessage,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };
    items.unshift(created);

    return HttpResponse.json(
      { data: created },
      {
        status: 201,
        headers: { Location: `/api/v1/market/items/${created.itemId}` },
      },
    );
  }),

  http.patch('*/api/v1/market/items/:id', async ({ request, params }) => {
    const url = new URL(request.url);
    const itemId = parseItemId(params.id);
    if (itemId === null) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_ITEM_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const index = items.findIndex((item) => item.itemId === itemId);
    if (index === -1) {
      return problemResponse(
        url.pathname,
        404,
        'MARKET_ITEM_NOT_FOUND',
        'Not Found',
        '해당 상품이 없음',
      );
    }

    const formData = await request.formData();
    const payload = await readJsonPart<UpdateMarketItemRequest>(formData.get('request'));
    const image = formData.get('image');

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_PRODUCT_REQUEST',
        'Bad Request',
        '필드 누락·금지된 null·이름/가격 범위 위반 또는 실질적인 수정 내용이 없음',
      );
    }

    const supportedKeys = ['name', 'price', 'description', 'purchaseMessage'] as const;
    const providedKeys = Object.keys(payload).filter((key) =>
      (supportedKeys as readonly string[]).includes(key),
    );

    if (providedKeys.length === 0 && !image) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_PRODUCT_REQUEST',
        'Bad Request',
        '필드 누락·금지된 null·이름/가격 범위 위반 또는 실질적인 수정 내용이 없음',
      );
    }

    const current = items[index];
    let nextName = current.name;
    let nextPrice = current.price;
    let nextDescription = current.description;
    let nextPurchaseMessage = current.purchaseMessage;
    let nextImageUrl = current.imageUrl;

    if ('name' in payload) {
      if (typeof payload.name !== 'string') {
        return problemResponse(
          url.pathname,
          400,
          'INVALID_PRODUCT_REQUEST',
          'Bad Request',
          '상품명은 null일 수 없습니다.',
        );
      }
      const trimmed = payload.name.trim();
      if (trimmed.length < 1 || trimmed.length > MARKET_CONSTRAINTS.NAME_MAX_LENGTH) {
        return problemResponse(
          url.pathname,
          400,
          'INVALID_PRODUCT_REQUEST',
          'Bad Request',
          '상품명은 1~64자여야 합니다.',
        );
      }
      nextName = trimmed;
    }

    if ('price' in payload) {
      if (
        typeof payload.price !== 'number' ||
        !Number.isInteger(payload.price) ||
        payload.price < MARKET_CONSTRAINTS.PRICE_MIN ||
        payload.price > MARKET_CONSTRAINTS.PRICE_MAX
      ) {
        return problemResponse(
          url.pathname,
          400,
          'INVALID_PRODUCT_REQUEST',
          'Bad Request',
          '포인트는 1 이상의 정수여야 합니다.',
        );
      }
      nextPrice = payload.price;
    }

    if ('description' in payload) {
      nextDescription = payload.description ?? null;
    }

    if ('purchaseMessage' in payload) {
      if (
        payload.purchaseMessage !== null &&
        typeof payload.purchaseMessage === 'string' &&
        payload.purchaseMessage.length > MARKET_CONSTRAINTS.PURCHASE_MESSAGE_MAX_LENGTH
      ) {
        return problemResponse(
          url.pathname,
          400,
          'INVALID_PRODUCT_REQUEST',
          'Bad Request',
          '자녀에게 메시지는 최대 255자까지 입력할 수 있습니다.',
        );
      }
      nextPurchaseMessage = payload.purchaseMessage ?? null;
    }

    if (image) {
      const imageError = validateImageFile(url.pathname, image);
      if (imageError) return imageError;
      nextImageUrl = await fileToDataUrl(image as File);
    }

    const updated: MarketItem = {
      ...current,
      name: nextName,
      price: nextPrice,
      description: nextDescription,
      purchaseMessage: nextPurchaseMessage,
      imageUrl: nextImageUrl,
      updatedAt: new Date().toISOString(),
    };
    items[index] = updated;

    return HttpResponse.json({ data: updated });
  }),

  http.delete('*/api/v1/market/items/:id', ({ request, params }) => {
    const url = new URL(request.url);
    const itemId = parseItemId(params.id);
    if (itemId === null) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_ITEM_ID',
        'Bad Request',
        'id가 1 이상의 정수가 아님',
      );
    }

    const index = items.findIndex((item) => item.itemId === itemId);
    if (index === -1) {
      return problemResponse(
        url.pathname,
        404,
        'MARKET_ITEM_NOT_FOUND',
        'Not Found',
        '해당 상품이 없음',
      );
    }

    items.splice(index, 1);
    return new HttpResponse(null, { status: 204 });
  }),

  http.post('*/api/v1/market/items/:id/purchases', async ({ request, params }) => {
    const url = new URL(request.url);
    const itemId = parseItemId(params.id);
    const idempotencyKey = request.headers.get('Idempotency-Key')?.trim() ?? '';

    let body: { expectedPrice?: unknown } | null = null;
    try {
      body = (await request.json()) as { expectedPrice?: unknown };
    } catch {
      body = null;
    }

    const expectedPrice = body?.expectedPrice;
    if (
      itemId === null ||
      !UUID_REGEX.test(idempotencyKey) ||
      typeof expectedPrice !== 'number' ||
      !Number.isInteger(expectedPrice) ||
      expectedPrice < 1
    ) {
      return problemResponse(
        url.pathname,
        400,
        'INVALID_PURCHASE_REQUEST',
        'Bad Request',
        'id·expectedPrice가 양의 정수가 아니거나 멱등성 키가 누락·유효하지 않음',
      );
    }

    const existing = purchaseIdempotencyMap.get(idempotencyKey);
    if (existing) {
      if (existing.itemId === itemId && existing.expectedPrice === expectedPrice) {
        return HttpResponse.json({ data: existing.response }, { status: 201 });
      }
      return problemResponse(
        url.pathname,
        409,
        'IDEMPOTENCY_KEY_CONFLICT',
        'Conflict',
        '같은 키를 서로 다른 구매 요청에 사용함',
      );
    }

    const item = items.find((entry) => entry.itemId === itemId);
    if (!item) {
      return problemResponse(
        url.pathname,
        404,
        'MARKET_ITEM_NOT_FOUND',
        'Not Found',
        '상품이 존재하지 않음',
      );
    }

    if (!item.isActive) {
      return problemResponse(
        url.pathname,
        409,
        'ITEM_NOT_FOR_SALE',
        'Conflict',
        '현재 판매 중지된 상품',
      );
    }

    if (item.price !== expectedPrice) {
      return problemResponse(
        url.pathname,
        409,
        'PRICE_CHANGED',
        'Conflict',
        '화면에서 확인한 가격과 서버의 현재 가격이 다름',
      );
    }

    if (childPoints < item.price) {
      return problemResponse(
        url.pathname,
        409,
        'INSUFFICIENT_POINTS',
        'Conflict',
        '현재 잔액이 상품 가격보다 적음',
      );
    }

    childPoints -= item.price;
    const created: MarketPurchase = {
      orderId: nextOrderId++,
      itemId: item.itemId,
      productName: item.name,
      productImageUrl: item.imageUrl,
      spentPoints: item.price,
      remainingPoints: childPoints,
      status: 'PENDING',
      purchaseMessage: item.purchaseMessage,
      purchasedAt: new Date().toISOString(),
      fulfilledAt: null,
    };

    orders.unshift({
      orderId: created.orderId,
      itemId: created.itemId,
      buyerId: MOCK_CHILD_ID,
      productName: created.productName,
      productImageUrl: created.productImageUrl,
      spentPoints: created.spentPoints,
      status: created.status,
      purchaseMessage: created.purchaseMessage,
      purchasedAt: created.purchasedAt,
      fulfilledAt: created.fulfilledAt,
    });
    purchaseIdempotencyMap.set(idempotencyKey, {
      itemId,
      expectedPrice,
      response: created,
    });

    return HttpResponse.json({ code: 'SUCCESS', message: 'OK', data: created }, { status: 201 });
  }),

  http.get('*/api/v1/points/me', () => {
    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: {
        balance: childPoints,
      },
    });
  }),

  http.get('*/api/v1/points/me/history', ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? '0');
    const size = Number(url.searchParams.get('size') ?? '20');
    const type = url.searchParams.get('type') ?? 'ALL';

    const historyItems = orders
      .filter(() => type === 'ALL' || type === 'SPEND')
      .map((order) => ({
        pointHistoryId: order.orderId,
        amount: -order.spentPoints,
        reason: order.productName,
        referenceType: 'MARKET',
        referenceId: order.orderId,
        afterPoint: childPoints,
        createdAt: order.purchasedAt,
      }));

    return HttpResponse.json({
      code: 'SUCCESS',
      message: 'OK',
      data: {
        balance: childPoints,
        items: historyItems.slice(page * size, (page + 1) * size),
        page,
        size,
        totalElements: historyItems.length,
      },
    });
  }),
];
