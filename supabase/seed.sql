-- Clear existing data
truncate table public.progress cascade;
truncate table public.lectures cascade;
truncate table public.blessing_progress cascade;
truncate table public.blessing_checklist_items cascade;

-- 1. Happiness Path (Intro) - Reference: True Parents Theory (참부모론)
-- Note: Please update these titles with the specific "True Parents Theory" lecture titles you have.
insert into public.lectures (category, title, description, video_url, order_index)
values
  ('intro', '제1강: 평화의 꿈과 하나님의 이상', '하나님께서 태초에 꿈꾸셨던 인류 한 가족의 이상세계에 대해 알아봅니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 1),
  ('intro', '제2강: 잃어버린 행복과 갈등의 원인', '인류 역사상 끊이지 않는 분쟁과 고통의 근본 원인은 무엇일까요?', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 2),
  ('intro', '제3강: 참부모와 새로운 희망', '인류를 구원하고 평화 세계를 열어갈 참부모님의 생애와 사상.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 3),
  ('intro', '제4강: 축복결혼과 참가정', '참된 사랑의 완성과 영원한 행복의 보금자리인 가정의 가치.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 4),
  ('intro', '제5강: 미래를 여는 우리의 책임', '평화로운 미래를 위해 우리가 실천해야 할 삶의 자세.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 5);

-- 2. Wonli Academy (Advanced) - Reference: Exposition of Divine Principle (원리강론)
insert into public.lectures (category, title, description, video_url, order_index)
values
  ('academy', '총서', '원리강론 전체의 개요와 진리 탐구의 필요성.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 1),
  ('academy', '제1장 창조원리', '하나님의 이성성상, 창조목적, 사위기대, 그리고 인간의 책임분담.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 2),
  ('academy', '제2장 타락론', '죄의 뿌리, 타락의 동기와 경로, 그리고 타락성의 본질.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 3),
  ('academy', '제3장 인류역사의 종말론', '말세의 징조와 새 시대의 도래, 그리고 우리의 자세.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 4),
  ('academy', '제4장 메시아의 강림과 그 재림의 목적', '예수님의 십자가와 재림주님에 대한 예언.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 5),
  ('academy', '제5장 부활론', '죽음과 부활의 의미, 그리고 영인체와 육신의 관계.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 6),
  ('academy', '제6장 예정론', '하나님의 예정과 인간의 책임에 대한 바른 이해.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 7),
  ('academy', '제7장 기독론', '예수님과 성신, 그리고 타락 인간의 중생.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 8),
  ('academy', '제8장 복귀섭리 서론', '타락 인간을 본연의 상태로 복귀해 나가는 탕감복귀 섭리.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 9),
  ('academy', '재림론', '재림주님은 언제, 어디로, 어떻게 오시는가?', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 10);

-- 3. Blessing Prep Curriculum - 축복을 준비하는 분들을 위한 예비 교육과정
-- Note: 아래 강의 제목/설명은 초안입니다. 소속 교회(가정교회) 및 본부의 공식 교재/영상으로 교체해주세요.
insert into public.lectures (category, title, description, video_url, order_index)
values
  ('blessing', '제1강: 축복이란 무엇인가', '하나님의 참사랑을 중심한 축복결혼의 의미와 그 가치를 알아봅니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 1),
  ('blessing', '제2강: 순결과 정조의 가치', '축복을 앞두고 지켜야 할 순결한 삶의 자세와 그 이유를 배웁니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 2),
  ('blessing', '제3강: 가정맹세와 참가정의 사명', '가정맹세의 의미를 깊이 이해하고 참가정으로서의 사명을 새롭게 다짐합니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 3),
  ('blessing', '제4강: 축복가정의 삶', '결혼 이후 부부와 자녀가 함께 만들어가는 참사랑의 가정 문화를 알아봅니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 4),
  ('blessing', '제5강: 축복식 예식과 절차 안내', '축복식 당일의 순서와 준비물, 예식의 의미를 미리 안내합니다.', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 5);

-- Blessing Preparation Checklist - 교육 외 준비사항 (서류/상담/서약)
insert into public.blessing_checklist_items (category, title, description, order_index)
values
  ('education', '행복의 길 강의 수강 완료', '가정연합의 핵심 메시지를 담은 입문 강의를 모두 시청합니다.', 1),
  ('education', '원리 아카데미 핵심 과정 수료', '창조원리, 타락론 등 원리강론 핵심 장을 학습합니다.', 2),
  ('education', '축복 예비교육 과정 수료', '위의 "축복 준비 교육과정"(5강)을 모두 시청하고 이해합니다.', 3),
  ('counseling', '지역 교회(가정교회) 지도자 상담', '소속 교회 담당 지도자와 만나 신앙과 결혼에 대해 상담합니다.', 4),
  ('counseling', '축복 카운슬링 참여', '배우자(또는 매칭)와 함께하는 축복 카운슬링 세션에 참여합니다.', 5),
  ('pledge', '가정맹세 암송 및 의미 이해', '가정맹세 8개 항을 암송하고 그 의미를 설명할 수 있도록 준비합니다.', 6),
  ('pledge', '축복 서약서 작성', '축복을 받기 위한 서약서를 정성껏 작성합니다.', 7),
  ('document', '신분증 및 증명사진 준비', '신청서 제출에 필요한 신분증 사본과 증명사진을 준비합니다.', 8),
  ('document', '가족관계/혼인관계 증명서 준비', '해당되는 경우 가족관계증명서 또는 혼인관계증명서를 준비합니다.', 9),
  ('document', '축복 신청서 제출', '소속 교회를 통해 축복 신청서를 작성하고 제출합니다.', 10);

-- 참고: 위 준비사항은 국가/지역/공동체에 따라 세부 내용이 다를 수 있습니다.
-- 반드시 소속 교회(가정교회) 및 본부 안내를 통해 최종 확인해주세요.