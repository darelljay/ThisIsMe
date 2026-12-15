# ThisIsMe - Personal Portfolio

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3040](http://localhost:3040) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

---

# Object-Oriented Programming Improvement

## 1. 개선 대상 및 목적

이번 개선의 대상은 개인 포트폴리오 웹사이트의 **프로젝트 정보 관리 기능**이다.

기존에는 프로젝트 정보가 일반 객체 배열 형태로 관리되고, 페이지 컴포넌트에서 프로젝트 데이터를 직접 조회하고 처리하는 구조를 사용하였다.

이러한 방식은 프로젝트 수가 적을 때는 간단하지만, 검색, 정렬, 데이터 검증 등의 기능이 추가될수록 페이지 컴포넌트가 여러 책임을 동시에 담당하게 된다는 한계가 있다.

이를 개선하기 위해 프로젝트 하나의 정보를 관리하는 `Project` 클래스와 전체 프로젝트 목록을 관리하는 `PortfolioManager` 클래스를 설계하여 데이터 관리와 화면 처리의 책임을 분리하고자 하였다.

## 2. 기존 방식과 변경 방식

### 기존 방식

- 프로젝트 정보를 일반 객체 배열로 관리
- 페이지 컴포넌트에서 프로젝트 목록에 직접 접근
- 데이터 처리와 화면 표시 로직이 함께 구성됨
- 데이터 유효성 검사와 중복 확인을 체계적으로 관리하기 어려움

### 변경 방식

- `Project` 클래스를 통해 개별 프로젝트의 데이터와 유효성 검사 관리
- `PortfolioManager` 클래스를 통해 프로젝트 목록 관리
- 검색, 정렬, 등록 등의 기능을 별도의 관리 객체에 분리
- 페이지 컴포넌트는 관리 객체를 통해 데이터를 전달받아 화면에 표시

| 구분 | 기존 방식 | 변경 방식 |
|---|---|---|
| 데이터 관리 | 일반 객체 배열 | Project 객체 |
| 목록 관리 | 페이지 컴포넌트 | PortfolioManager |
| 데이터 검증 | 개별 로직으로 처리 | Project 내부에서 관리 |
| 검색 및 정렬 | 페이지 내부에서 처리 | PortfolioManager에서 처리 |
| 책임 분리 | 데이터와 화면 로직 혼합 | 객체별 책임 분리 |

## 3. 주요 객체와 역할

### 3.1 Project

프로젝트 하나의 정보를 관리하는 객체이다.

**주요 속성**
- `id`: 프로젝트 고유 식별자
- `title`: 프로젝트 제목
- `description`: 프로젝트 설명
- `image`: 프로젝트 이미지
- `technologies`: 사용 기술 목록

**주요 책임**
- 프로젝트 데이터 보관
- 필수 정보 유효성 검사
- 잘못된 데이터 생성 방지

### 3.2 PortfolioManager

여러 Project 객체를 관리하는 객체이다.

**주요 책임**
- 프로젝트 등록 및 목록 관리
- 중복 ID 검사
- 프로젝트 검색
- 프로젝트 정렬
- 전체 프로젝트 목록 반환

### 3.3 객체 간 협력 관계

`PortfolioManager`는 여러 `Project` 객체를 관리한다. 새로운 프로젝트가 등록되면 프로젝트의 유효성을 확인하고, 기존 ID와 중복되는지 검사한 후 목록에 추가한다.

페이지 컴포넌트는 `PortfolioManager`에 필요한 데이터를 요청하고, 반환받은 프로젝트 정보를 화면에 표시한다.

```text
        Portfolio Page
               |
               v
      PortfolioManager
               |
        +------+------+ 
        |      |      |
        v      v      v
     Project Project Project
        |
        v
   Data Validation
```

## 4. 적용한 객체지향 개념

### 캡슐화 (Encapsulation)

프로젝트의 데이터와 관련 검증 기능을 `Project` 클래스 내부에 구성하였다. 이를 통해 프로젝트 데이터와 관련 규칙을 하나의 객체에서 관리할 수 있도록 하였다.

### 단일 책임 원칙 (Single Responsibility Principle)

`Project`는 개별 프로젝트의 데이터와 유효성을 관리하고, `PortfolioManager`는 전체 프로젝트 목록과 검색 및 정렬을 담당하도록 역할을 분리하였다.

### 객체 간 협력 (Object Collaboration)

`PortfolioManager`는 `Project` 객체들을 관리하고, 페이지 컴포넌트는 `PortfolioManager`를 통해 필요한 데이터를 전달받는다. 각 객체가 자신의 책임을 수행하면서 전체 기능을 완성하도록 설계하였다.

## 5. 동작 확인 사례

다음 항목을 기준으로 프로젝트 관리 기능의 정상 동작 여부를 확인한다.

| 확인 항목 | 입력 및 실행 조건 | 기대 결과 |
|---|---|---|
| 프로젝트 등록 | 유효한 프로젝트 정보 입력 | 목록에 프로젝트 추가 |
| 필수 정보 검증 | 제목이 비어 있는 프로젝트 등록 | 등록 거부 |
| 중복 검사 | 기존 ID와 동일한 ID 등록 | 중복 등록 거부 |
| 프로젝트 검색 | 특정 제목으로 검색 | 조건에 맞는 프로젝트 반환 |
| 검색 결과 없음 | 존재하지 않는 제목 검색 | 빈 결과 반환 |
| 검색 초기화 | 검색 조건 제거 | 전체 프로젝트 반환 |
| 프로젝트 정렬 | 정렬 기능 실행 | 지정된 기준으로 목록 반환 |

실제 테스트 결과는 구현 및 실행 후 확인한 내용을 기준으로 기록한다.

## 6. 설계 결정 및 대안 비교

### 결정 1. Project 클래스를 통한 데이터 관리

일반 객체 배열을 그대로 사용하는 대신 `Project` 클래스를 도입하였다.

일반 객체 배열은 간단하게 데이터를 저장할 수 있지만, 데이터 검증이나 관련 규칙을 여러 위치에서 관리해야 할 수 있다. `Project` 클래스를 사용하면 프로젝트 데이터와 검증 규칙을 한곳에 모을 수 있다는 장점이 있다.

다만 단순히 데이터를 저장하는 경우에는 일반 객체보다 클래스 정의와 생성 과정이 추가되어 코드가 다소 복잡해질 수 있다.

### 결정 2. PortfolioManager를 통한 관리 책임 분리

페이지 컴포넌트에서 직접 프로젝트 목록을 관리하는 대신 `PortfolioManager`를 별도로 설계하였다.

이를 통해 화면을 표시하는 기능과 프로젝트 데이터를 관리하는 기능을 분리할 수 있다. 향후 검색이나 필터링 기능이 추가되더라도 화면 컴포넌트의 변경을 최소화할 수 있다.

반면 관리 객체가 추가되면서 코드 파일과 객체 간 관계가 늘어난다는 비용이 있다. 프로젝트 규모가 매우 작다면 이러한 분리가 오히려 불필요한 복잡성을 만들 수 있다는 한계도 있다.

## 7. 결론

이번 개선에서는 개인 포트폴리오의 프로젝트 관리 기능을 중심으로 객체지향 설계를 적용하였다.

`Project`와 `PortfolioManager`를 통해 개별 프로젝트의 데이터 관리와 전체 목록 관리 책임을 분리하였으며, 캡슐화와 단일 책임 원칙, 객체 간 협력 개념을 적용하였다.

이를 통해 기존 화면 기능을 유지하면서도 프로젝트 관리 로직을 독립적으로 구성할 수 있는 구조를 설계하였다.

---

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out [the Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details. 