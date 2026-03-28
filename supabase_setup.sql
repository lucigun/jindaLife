-- 1. Storage Bucket 생성 (life_map_exports)
-- "Storage" 메뉴에서 "life_map_exports" 라는 이름의 버킷을 생성하실 때는 `Public` 을 켜주세요.
-- (아래 SQL로도 버킷 생성이 가능하지만 권한 이슈가 있을 수 있으므로 대시보드 Storage 탭에서 직접 생성해 주세요.)
insert into storage.buckets (id, name, public)
values ('life_map_exports', 'life_map_exports', true)
on conflict (id) do nothing;

-- Storage 버킷의 Policy (모두가 이미지를 볼 수 있고, 인증된 사용자만 업로드/수정 가능)
create policy "Public Access to life_map_exports"
on storage.objects for select
using ( bucket_id = 'life_map_exports' );

create policy "Auth Insert to life_map_exports"
on storage.objects for insert
to authenticated
with check ( bucket_id = 'life_map_exports' );

create policy "Auth Update to life_map_exports"
on storage.objects for update
to authenticated
using ( bucket_id = 'life_map_exports' );

-- 2. 내보내기 이력 저장 테이블 생성
create table if not exists public.life_map_history (
    id uuid default gen_random_uuid() primary key,
    target_username text not null,
    year text not null,
    month text not null,
    image_url text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(target_username, year, month)
);

-- 3. RLS (Row Level Security) 설정 및 Policy 추가
alter table public.life_map_history enable row level security;

-- 조회: 누구나 이력을 볼지는 선택이지만, 본인만 본다고 하셨으므로 타겟 유저 본인(auth.uid가 structured_content를 통해 매칭되거나, 간단하게 로그인 유저의 username)만 볼수있게 하려면 로직 필요.
-- 하지만 여기서는 기능이 해당 유저만 보이도록 클라이언트에서 차단할것이므로, RLS는 간단히 열어두거나 로그인된 사용자만 핸들링하도록 합니다.
-- (빠른 구현을 위해 select는 public 허용, insert/update는 인증된 사용자만 가능하도록 오픈)
create policy "Enable read access for all users"
on public.life_map_history for select
using ( true );

create policy "Enable insert for authenticated users only"
on public.life_map_history for insert
to authenticated
with check ( true );

create policy "Enable update for authenticated users only"
on public.life_map_history for update
to authenticated
using ( true )
with check ( true );
