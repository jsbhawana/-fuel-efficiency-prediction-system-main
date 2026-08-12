#!/usr/bin/env python3
import pandas as pd
import numpy as np

# Load EPA dataset
print("Loading EPA dataset...")
df = pd.read_csv('EPA_True_MPG_2000_2026_ML_Ready.csv', on_bad_lines='skip')

# Strip column names to remove leading/trailing spaces
df.columns = df.columns.str.strip()

print('=== EPA Dataset Statistics ===')
print(f'Total Records: {len(df)}')
print(f'Columns: {list(df.columns)}')
print(f'Missing Values: {df.isnull().sum().sum()}')

print(f'\n=== Combined MPG Stats ===')
print(f'Mean: {df["combined_mpg"].mean():.2f}')
print(f'Median: {df["combined_mpg"].median():.2f}')
print(f'Std Dev: {df["combined_mpg"].std():.2f}')
print(f'Min: {df["combined_mpg"].min():.2f}')
print(f'Max: {df["combined_mpg"].max():.2f}')
print(f'25th %ile: {df["combined_mpg"].quantile(0.25):.2f}')
print(f'75th %ile: {df["combined_mpg"].quantile(0.75):.2f}')

print(f'\n=== Fuel Type Distribution ===')
fuel_dist = df['fuel_type'].value_counts()
for fuel, count in fuel_dist.items():
    pct = (count / len(df)) * 100
    print(f'{fuel}: {count} ({pct:.1f}%)')

print(f'\n=== Cylinders Distribution ===')
cyl_dist = df['cylinders'].value_counts().sort_index()
for cyl, count in cyl_dist.items():
    pct = (count / len(df)) * 100
    print(f'{int(cyl)} cylinders: {count} ({pct:.1f}%)')

print(f'\n=== Vehicle Class Distribution ===')
vclass_dist = df['vehicle_class'].value_counts()
for vclass, count in vclass_dist.items():
    pct = (count / len(df)) * 100
    print(f'{vclass}: {count} ({pct:.1f}%)')

print(f'\n=== Drive Type Distribution ===')
drive_dist = df['drive'].value_counts()
for drive, count in drive_dist.items():
    pct = (count / len(df)) * 100
    print(f'{drive}: {count} ({pct:.1f}%)')

print(f'\n=== Transmission Distribution ===')
trans_dist = df['transmission'].value_counts()
for trans, count in trans_dist.items():
    pct = (count / len(df)) * 100
    print(f'{trans}: {count} ({pct:.1f}%)')

print(f'\n=== Make Distribution (Top 10) ===')
make_dist = df['make'].value_counts().head(10)
for make, count in make_dist.items():
    pct = (count / len(df)) * 100
    print(f'{make}: {count} ({pct:.1f}%)')
