using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Common.Models
{
    public class Result
    {
        public bool IsSuccess { get; }
        public bool IsFailure => !IsSuccess;
        public string Error { get; }
        public string? ErrorCode { get; }
        public IReadOnlyList<string> Errors { get; }

        protected Result(bool isSuccess, string error, string? errorCode, IReadOnlyList<string>? errors = null)
        {
            if (isSuccess && !string.IsNullOrEmpty(error))
                throw new InvalidOperationException();
            if (!isSuccess && string.IsNullOrEmpty(error) && (errors == null || errors.Count == 0))
                throw new InvalidOperationException();

            IsSuccess = isSuccess;
            Error = error;
            ErrorCode = errorCode;
            Errors = errors ?? Array.Empty<string>();
        }

        public static Result Success() => new(true, string.Empty, null);
        public static Result Failure(string error, string? errorCode = null) => new(false, error, errorCode);
        public static Result Failure(IReadOnlyList<string> errors) => new(false, "Multiple errors occurred.", null, errors);
    }

    public class Result<T> : Result
    {
        private readonly T? _value;
        public T Value => IsSuccess ? _value! : throw new InvalidOperationException();

        protected Result(bool isSuccess, string error, string? errorCode, T? value, IReadOnlyList<string>? errors = null) 
            : base(isSuccess, error, errorCode, errors)
        {
            _value = value;
        }

        public static Result<T> Success(T value) => new(true, string.Empty, null, value);
        public new static Result<T> Failure(string error, string? errorCode = null) => new(false, error, errorCode, default);
        public new static Result<T> Failure(IReadOnlyList<string> errors) => new(false, "Multiple errors occurred.", null, default, errors);
    }
}
